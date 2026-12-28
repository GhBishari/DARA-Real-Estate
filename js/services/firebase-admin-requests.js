/**
 * DARA Real Estate — Admin-Only Cloud Firestore Ownership Requests Adapter
 * Provides authenticated administrator read (`list`) and status-only `updateStatus`
 * operations against `ownershipRequests/{requestId}`.
 * Loaded exclusively on `/admin/dashboard.html` and `/admin/requests.html`.
 * Never falls back to localStorage and never deletes documents.
 */
import {
  collection,
  query,
  orderBy,
  getDocsFromServer,
  doc,
  updateDoc
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import {
  getFirestoreDb,
  getFirebaseStatus
} from './firebase-init.js';
import {
  getCurrentUser,
  verifyAdminClaim,
  requireAdmin
} from './firebase-auth.js';

export const OWNERSHIP_REQUESTS_COLLECTION = 'ownershipRequests';

export const ALLOWED_REQUEST_STATUSES = Object.freeze([
  'New',
  'Under Review',
  'Approved',
  'Rejected'
]);

const REQUEST_TIMEOUT_MS = 12000;

function createServiceError(code, message, cause) {
  var err = new Error(message);
  err.code = code;
  if (cause) {
    err.cause = cause;
  }
  return err;
}

function formatDateFromTimestamp(tsValue) {
  if (!tsValue) return '';
  try {
    var date = typeof tsValue.toDate === 'function' ? tsValue.toDate() : new Date(tsValue);
    if (isNaN(date.getTime())) return '';
    return date.toISOString().slice(0, 10);
  } catch (err) {
    return '';
  }
}

function mapRequestDoc(docSnap) {
  var data = docSnap.data() || {};
  return {
    id: docSnap.id,
    reference: String(data.reference || docSnap.id),
    customerName: String(data.customerName || ''),
    customerEmail: String(data.customerEmail || ''),
    customerPhone: String(data.customerPhone || ''),
    propertyId: String(data.propertyId || ''),
    propertyTitle: String(data.propertyTitle || ''),
    submittedAt: String(data.submittedAt || formatDateFromTimestamp(data.createdAt)),
    financingType: String(data.financingType || 'Standard'),
    status: String(data.status || 'New'),
    notes: String(data.notes || ''),
    source: 'firestore'
  };
}

async function ensureAdminFirestoreReady() {
  var fbStatus = getFirebaseStatus();
  var db = getFirestoreDb();

  if (fbStatus.status === 'disabled') {
    throw createServiceError('firebase-disabled', 'Firebase is disabled in configuration.');
  }
  if (!fbStatus.initialized || !db) {
    throw createServiceError(
      'firebase-unavailable',
      fbStatus.errorMessage || 'Cloud Firestore is unavailable.'
    );
  }
  if (globalThis.navigator && globalThis.navigator.onLine === false) {
    throw createServiceError(
      'unavailable',
      'Browser is offline. Cannot reach Cloud Firestore.'
    );
  }

  var currentUser = getCurrentUser();
  var authCheck = currentUser
    ? await verifyAdminClaim(currentUser, false)
    : await requireAdmin(true);

  if (!authCheck.ok || !authCheck.isAdmin) {
    throw authCheck.error || createServiceError(
      authCheck.reason === 'network-error' ? 'unavailable' : 'permission-denied',
      'Verified administrator authentication is required.'
    );
  }

  return db;
}

function withTimeout(promise, timeoutMessage) {
  var timeoutId = null;
  var timeoutPromise = new Promise(function (_, reject) {
    timeoutId = setTimeout(function () {
      reject(createServiceError('firebase-timeout', timeoutMessage));
    }, REQUEST_TIMEOUT_MS);
  });

  return Promise.race([promise, timeoutPromise]).finally(function () {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
  });
}

/**
 * List all ownership requests from Cloud Firestore ordered by newest `createdAt` first.
 * @returns {Promise<Array<Record<string, unknown>>>}
 */
export async function listOwnershipRequests() {
  var db = await ensureAdminFirestoreReady();
  var requestsRef = collection(db, OWNERSHIP_REQUESTS_COLLECTION);
  var q = query(requestsRef, orderBy('createdAt', 'desc'));

  try {
    var snapshot = await withTimeout(
      getDocsFromServer(q),
      'Timed out while loading ownership requests from Cloud Firestore.'
    );
    var items = [];
    snapshot.forEach(function (docSnap) {
      items.push(mapRequestDoc(docSnap));
    });
    return items;
  } catch (err) {
    var code = (err && err.code) ? String(err.code) : 'firestore-read-failed';
    var msg = (err && err.message) ? String(err.message) : 'Failed to load ownership requests.';
    console.error('[DARA Firestore Admin] Request listing failed (' + code + '):', err);
    throw createServiceError(code, msg, err);
  }
}

/**
 * Update ONLY the `status` field on an ownership request document in Cloud Firestore.
 * Validates permitted status values strictly before writing.
 * @param {string} requestId
 * @param {string} nextStatus
 * @returns {Promise<{id: string, status: string, source: string}>}
 */
export async function updateOwnershipRequestStatus(requestId, nextStatus) {
  var id = String(requestId || '').trim();
  var statusValue = String(nextStatus || '').trim();

  if (!id) {
    throw createServiceError('invalid-argument', 'Request document ID is required.');
  }
  if (ALLOWED_REQUEST_STATUSES.indexOf(statusValue) === -1) {
    throw createServiceError('invalid-argument', 'Unsupported ownership request status: ' + statusValue);
  }

  var db = await ensureAdminFirestoreReady();
  var docRef = doc(db, OWNERSHIP_REQUESTS_COLLECTION, id);

  try {
    await withTimeout(
      updateDoc(docRef, { status: statusValue }),
      'Timed out while updating ownership request status in Cloud Firestore.'
    );
    return {
      id: id,
      status: statusValue,
      source: 'firestore'
    };
  } catch (err) {
    var code = (err && err.code) ? String(err.code) : 'firestore-write-failed';
    var msg = (err && err.message) ? String(err.message) : 'Failed to update ownership request status.';
    console.error('[DARA Firestore Admin] Status update failed (' + code + '):', err);
    throw createServiceError(code, msg, err);
  }
}

const firebaseAdminRequestsBridge = Object.freeze({
  COLLECTION: OWNERSHIP_REQUESTS_COLLECTION,
  ALLOWED_STATUSES: ALLOWED_REQUEST_STATUSES,
  list: listOwnershipRequests,
  updateStatus: updateOwnershipRequestStatus
});

const daraNamespace = globalThis.DARA = globalThis.DARA || {};
daraNamespace.firebaseAdminRequests = firebaseAdminRequestsBridge;

export default firebaseAdminRequestsBridge;
