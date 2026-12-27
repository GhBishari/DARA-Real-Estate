/**
 * DARA Real Estate — Cloud Firestore Ownership Request Submission Adapter
 * Performs strictly write-only document creation in `ownershipRequests/{requestId}`
 * matching the published Firestore security rules. No reads, queries, updates,
 * deletes, Auth calls, or admin activity writes are performed here.
 */
import {
  collection,
  addDoc,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import {
  getFirestoreDb,
  getFirebaseStatus
} from './firebase-init.js';

export const OWNERSHIP_REQUESTS_COLLECTION = 'ownershipRequests';

const ALLOWED_FINANCING_TYPES = [
  'Private Cash Acquisition',
  'Private Banking Facility',
  'Family Office / Investment'
];

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const SAFE_ID_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9_-]*$/;
const WRITE_TIMEOUT_MS = 12000;

function todayISO() {
  var d = new Date();
  var y = String(d.getFullYear());
  var m = String(d.getMonth() + 1).padStart(2, '0');
  var day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

/**
 * Generate a non-sequential, unique reference identifier without reading any records.
 * Format: REQ-YYYYMMDD-XXXXXX (19 characters, alphanumeric + hyphens).
 */
function generateUniqueReference() {
  var now = new Date();
  var y = String(now.getFullYear());
  var m = String(now.getMonth() + 1).padStart(2, '0');
  var d = String(now.getDate()).padStart(2, '0');
  var alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var suffix = '';

  if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
    var bytes = new Uint8Array(6);
    globalThis.crypto.getRandomValues(bytes);
    for (var i = 0; i < bytes.length; i += 1) {
      suffix += alphabet[bytes[i] % alphabet.length];
    }
  } else {
    for (var j = 0; j < 6; j += 1) {
      suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
  }

  return 'REQ-' + y + m + d + '-' + suffix;
}

function createCodedError(code, message, cause) {
  var err = new Error(message);
  err.code = code;
  if (cause) {
    err.cause = cause;
  }
  return err;
}

/**
 * Validate and shape an ownership request payload strictly into the 11-field schema.
 */
function buildFirestorePayload(input) {
  var customerName = String((input && input.customerName) || '').trim();
  var customerEmail = String((input && input.customerEmail) || '').trim();
  var customerPhone = String((input && input.customerPhone) || '').trim();
  var propertyId = String((input && input.propertyId) || '').trim();
  var propertyTitle = String((input && input.propertyTitle) || '').trim();
  var financingType = String((input && input.financingType) || '').trim();
  var notes = String((input && input.notes) || '').trim();
  var submittedAt = todayISO();
  var reference = generateUniqueReference();

  if (customerName.length < 2 || customerName.length > 120) {
    throw createCodedError('invalid-argument', 'Customer name must be between 2 and 120 characters.');
  }
  if (customerEmail.length < 5 || customerEmail.length > 254 || !EMAIL_PATTERN.test(customerEmail)) {
    throw createCodedError('invalid-argument', 'Please provide a valid email address.');
  }
  if (customerPhone.length < 6 || customerPhone.length > 30) {
    throw createCodedError('invalid-argument', 'Telephone must be between 6 and 30 characters.');
  }
  if (propertyId.length < 2 || propertyId.length > 64 || !SAFE_ID_PATTERN.test(propertyId)) {
    throw createCodedError('invalid-argument', 'Invalid property identifier.');
  }
  if (propertyTitle.length < 3 || propertyTitle.length > 160) {
    throw createCodedError('invalid-argument', 'Property title must be between 3 and 160 characters.');
  }
  if (ALLOWED_FINANCING_TYPES.indexOf(financingType) === -1) {
    throw createCodedError('invalid-argument', 'Invalid acquisition method.');
  }
  if (notes.length > 2000) {
    throw createCodedError('invalid-argument', 'Notes must not exceed 2000 characters.');
  }

  return {
    recordPreview: {
      reference: reference,
      customerName: customerName,
      customerEmail: customerEmail,
      customerPhone: customerPhone,
      propertyId: propertyId,
      propertyTitle: propertyTitle,
      submittedAt: submittedAt,
      financingType: financingType,
      status: 'New',
      notes: notes
    },
    firestoreDoc: {
      reference: reference,
      customerName: customerName,
      customerEmail: customerEmail,
      customerPhone: customerPhone,
      propertyId: propertyId,
      propertyTitle: propertyTitle,
      submittedAt: submittedAt,
      financingType: financingType,
      status: 'New',
      notes: notes,
      createdAt: serverTimestamp()
    }
  };
}

/**
 * Create a new ownership request document in Cloud Firestore (`ownershipRequests`).
 * Does NOT perform any reads, queries, updates, deletes, or localStorage fallbacks.
 * @param {Record<string, unknown>} payload
 * @returns {Promise<Record<string, unknown>>}
 */
export async function createOwnershipRequest(payload) {
  var status = getFirebaseStatus();
  var db = getFirestoreDb();

  if (!status.initialized || !db) {
    throw createCodedError(
      'firebase-unavailable',
      status.errorMessage || 'Cloud Firestore is not initialized.'
    );
  }

  if (globalThis.navigator && globalThis.navigator.onLine === false) {
    throw createCodedError(
      'firebase-unavailable',
      'Browser is offline. Cannot transmit ownership request to Cloud Firestore.'
    );
  }

  var built = buildFirestorePayload(payload);
  var requestsCol = collection(db, OWNERSHIP_REQUESTS_COLLECTION);
  var timeoutId = null;

  try {
    var writePromise = addDoc(requestsCol, built.firestoreDoc);
    var timeoutPromise = new Promise(function (_, reject) {
      timeoutId = setTimeout(function () {
        reject(createCodedError(
          'firebase-timeout',
          'Cloud Firestore request timed out without confirmation.'
        ));
      }, WRITE_TIMEOUT_MS);
    });

    var docRef = await Promise.race([writePromise, timeoutPromise]);
    return Object.assign({
      id: docRef.id,
      persistence: 'firestore'
    }, built.recordPreview);
  } catch (err) {
    var code = (err && err.code) ? String(err.code) : 'firestore-write-failed';
    var msg = (err && err.message) ? String(err.message) : 'Failed to store ownership request in Cloud Firestore.';
    console.error('[DARA Firestore] Ownership request submission failed (' + code + '):', err);
    throw createCodedError(code, msg, err);
  } finally {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
  }
}

const firestoreRequestsBridge = Object.freeze({
  COLLECTION: OWNERSHIP_REQUESTS_COLLECTION,
  create: createOwnershipRequest
});

const daraNamespace = globalThis.DARA = globalThis.DARA || {};
daraNamespace.firestoreRequests = firestoreRequestsBridge;

export default firestoreRequestsBridge;
