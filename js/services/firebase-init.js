/**
 * DARA Real Estate — Firebase & Cloud Firestore Foundation Module
 * Official Firebase Modular Web SDK v13.5.1 loaded via browser ES modules.
 * Initializes the Firebase app and Firestore database once without enabling Auth
 * or altering the active localStorage request workflow.
 */
import {
  initializeApp,
  getApps,
  getApp,
  SDK_VERSION
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

export const FIREBASE_SDK_VERSION = '13.5.1';

const REQUIRED_WEB_CONFIG_KEYS = ['apiKey', 'authDomain', 'projectId', 'appId'];

const state = {
  initialized: false,
  status: 'pending',
  sdkVersion: FIREBASE_SDK_VERSION,
  loadedSdkVersion: SDK_VERSION || FIREBASE_SDK_VERSION,
  projectId: null,
  app: null,
  db: null,
  error: null
};

/**
 * Validate minimal required public Firebase Web App config keys.
 * @param {Record<string, unknown>} webConfig
 */
function validateWebConfig(webConfig) {
  if (!webConfig || typeof webConfig !== 'object') {
    throw new Error('Missing DARA.config.firebase.webConfig object.');
  }

  const missing = REQUIRED_WEB_CONFIG_KEYS.filter(function (key) {
    return typeof webConfig[key] !== 'string' || !webConfig[key].trim();
  });

  if (missing.length) {
    throw new Error('Incomplete Firebase webConfig. Missing: ' + missing.join(', '));
  }
}

/**
 * Initialize Firebase App and Firestore database at most once.
 * Catches configuration or SDK errors safely so fallback behavior stays intact.
 */
function initializeFirebaseOnce() {
  if (state.initialized && state.app && state.db) {
    return state;
  }

  const DARA = globalThis.DARA = globalThis.DARA || {};
  const fbSettings = DARA.config && DARA.config.firebase;

  if (fbSettings && fbSettings.enabled === false) {
    state.status = 'disabled';
    state.error = null;
    return state;
  }

  try {
    const webConfig = fbSettings && fbSettings.webConfig;
    validateWebConfig(webConfig);

    const app = getApps().length ? getApp() : initializeApp(webConfig);
    const db = getFirestore(app);

    state.app = app;
    state.db = db;
    state.projectId = app.options && app.options.projectId ? app.options.projectId : webConfig.projectId;
    state.initialized = true;
    state.status = 'ready';
    state.error = null;

    globalThis.dispatchEvent(new CustomEvent('dara:firebase-ready', {
      detail: {
        projectId: state.projectId,
        sdkVersion: state.loadedSdkVersion
      }
    }));
  } catch (err) {
    state.app = null;
    state.db = null;
    state.initialized = false;
    state.status = 'error';
    state.error = err instanceof Error ? err : new Error(String(err));

    console.error('[DARA Firebase] Initialization failed; localStorage fallback remains active:', state.error);

    globalThis.dispatchEvent(new CustomEvent('dara:firebase-error', {
      detail: {
        message: state.error.message,
        error: state.error
      }
    }));
  }

  return state;
}

initializeFirebaseOnce();

/**
 * Return the singleton FirebaseApp instance, or null if disabled/failed.
 * @returns {import('https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js').FirebaseApp | null}
 */
export function getFirebaseApp() {
  return state.app;
}

/**
 * Return the singleton Cloud Firestore database instance, or null if disabled/failed.
 * @returns {import('https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js').Firestore | null}
 */
export function getFirestoreDb() {
  return state.db;
}

/**
 * Return a safe non-mutating status summary for diagnostics and adapters.
 */
export function getFirebaseStatus() {
  return {
    initialized: state.initialized,
    status: state.status,
    sdkVersion: state.loadedSdkVersion,
    projectId: state.projectId,
    errorMessage: state.error ? state.error.message : null
  };
}

/**
 * Promise resolving with the Firebase integration payload without rejecting on failure.
 */
export function ready() {
  return Promise.resolve({
    ok: state.initialized,
    status: state.status,
    app: state.app,
    db: state.db,
    error: state.error
  });
}

const firebaseBridge = Object.freeze({
  get sdkVersion() { return state.loadedSdkVersion; },
  get initialized() { return state.initialized; },
  get status() { return state.status; },
  get projectId() { return state.projectId; },
  get app() { return state.app; },
  get db() { return state.db; },
  get error() { return state.error; },
  isReady: function () { return Boolean(state.initialized && state.app && state.db); },
  getApp: getFirebaseApp,
  getDb: getFirestoreDb,
  getStatus: getFirebaseStatus,
  ready: ready
});

const daraNamespace = globalThis.DARA = globalThis.DARA || {};
daraNamespace.firebase = firebaseBridge;

export const firebaseApp = state.app;
export const firestoreDb = state.db;
export default firebaseBridge;
