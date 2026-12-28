/**
 * DARA Real Estate — Firebase Authentication & Admin Claim Verification Module
 * Official Firebase Modular Web SDK v13.5.1.
 * Provides email/password sign-in, forced ID-token claim verification (`claims.admin === true`),
 * persistent session observation, real sign-out, and route protection helpers.
 * Loaded exclusively on `/admin/` pages.
 */
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  getIdTokenResult
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {
  getFirebaseApp,
  getFirebaseStatus
} from './firebase-init.js';

let authInstance = null;
let initError = null;
let initialUserPromise = null;

function createAuthError(code, message, cause) {
  var err = new Error(message);
  err.code = code;
  if (cause) {
    err.cause = cause;
  }
  return err;
}

function isNetworkFailure(err) {
  if (globalThis.navigator && globalThis.navigator.onLine === false) {
    return true;
  }
  var code = err && err.code ? String(err.code) : '';
  return code === 'auth/network-request-failed' || code === 'unavailable';
}

function initializeAuthOnce() {
  if (authInstance) {
    return authInstance;
  }

  var fbStatus = getFirebaseStatus();
  if (fbStatus.status === 'disabled') {
    return null;
  }

  var app = getFirebaseApp();
  if (!fbStatus.initialized || !app) {
    initError = createAuthError(
      'firebase-unavailable',
      fbStatus.errorMessage || 'Firebase App is not initialized.'
    );
    return null;
  }

  try {
    authInstance = getAuth(app);
    initError = null;
    return authInstance;
  } catch (err) {
    initError = err instanceof Error ? err : new Error(String(err));
    console.error('[DARA Auth] Failed to initialize Firebase Auth:', initError);
    return null;
  }
}

initializeAuthOnce();

/**
 * Wait for Firebase Auth's initial persistence resolution (`onAuthStateChanged` first tick).
 * @returns {Promise<import('https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js').User | null>}
 */
export function waitForInitialAuthUser() {
  var auth = initializeAuthOnce();
  if (!auth) {
    return Promise.resolve(null);
  }

  if (initialUserPromise) {
    return initialUserPromise;
  }

  initialUserPromise = new Promise(function (resolve, reject) {
    var unsubscribe = onAuthStateChanged(
      auth,
      function (user) {
        if (typeof unsubscribe === 'function') {
          unsubscribe();
        }
        resolve(user || null);
      },
      function (err) {
        if (typeof unsubscribe === 'function') {
          unsubscribe();
        }
        reject(err);
      }
    );
  });

  return initialUserPromise;
}

/**
 * Return the synchronously tracked current Firebase Auth user, if any.
 */
export function getCurrentUser() {
  return authInstance ? authInstance.currentUser : null;
}

/**
 * Inspect ID token claims for `user` and require strictly `claims.admin === true`.
 * If `forceRefresh` is true, refreshes the ID token from Firebase Auth servers.
 * Automatically signs out non-admin authenticated accounts.
 */
export async function verifyAdminClaim(user, forceRefresh = true) {
  var auth = initializeAuthOnce();
  if (!auth) {
    return {
      ok: false,
      reason: getFirebaseStatus().status === 'disabled' ? 'disabled' : 'unavailable',
      isAdmin: false,
      user: null,
      email: null,
      uid: null,
      claims: null,
      error: initError
    };
  }

  if (!user) {
    return {
      ok: false,
      reason: 'unauthenticated',
      isAdmin: false,
      user: null,
      email: null,
      uid: null,
      claims: null,
      error: null
    };
  }

  try {
    var tokenResult = await getIdTokenResult(user, Boolean(forceRefresh));
    var claims = (tokenResult && tokenResult.claims) ? tokenResult.claims : {};
    var isAdmin = claims.admin === true;

    if (!isAdmin) {
      try {
        await signOut(auth);
      } catch (signOutErr) {
        console.warn('[DARA Auth] Sign-out cleanup for non-admin user encountered an error:', signOutErr);
      }
      return {
        ok: false,
        reason: 'not-admin',
        isAdmin: false,
        user: null,
        email: null,
        uid: null,
        claims: null,
        error: createAuthError(
          'auth/unauthorized-admin',
          'Account does not hold verified administrator privileges.'
        )
      };
    }

    return {
      ok: true,
      reason: 'authorized',
      isAdmin: true,
      user: user,
      email: user.email || '',
      uid: user.uid,
      claims: claims,
      error: null
    };
  } catch (err) {
    var reason = isNetworkFailure(err) ? 'network-error' : 'auth-error';
    return {
      ok: false,
      reason: reason,
      isAdmin: false,
      user: null,
      email: null,
      uid: null,
      claims: null,
      error: err instanceof Error ? err : new Error(String(err))
    };
  }
}

/**
 * Verify the active browser session on protected admin pages.
 * Always forces ID-token refresh on entry so revoked/unclaimed accounts cannot enter.
 */
export async function requireAdmin(forceRefresh = true) {
  var fbStatus = getFirebaseStatus();
  if (fbStatus.status === 'disabled') {
    return {
      ok: false,
      reason: 'disabled',
      isAdmin: false,
      user: null,
      email: null,
      uid: null,
      claims: null,
      error: null
    };
  }

  var auth = initializeAuthOnce();
  if (!auth) {
    return {
      ok: false,
      reason: 'unavailable',
      isAdmin: false,
      user: null,
      email: null,
      uid: null,
      claims: null,
      error: initError || createAuthError('firebase-unavailable', 'Firebase Auth service is unavailable.')
    };
  }

  try {
    await waitForInitialAuthUser();
    var user = auth.currentUser;
    return await verifyAdminClaim(user, forceRefresh);
  } catch (err) {
    var reason = isNetworkFailure(err) ? 'network-error' : 'unavailable';
    return {
      ok: false,
      reason: reason,
      isAdmin: false,
      user: null,
      email: null,
      uid: null,
      claims: null,
      error: err instanceof Error ? err : new Error(String(err))
    };
  }
}

/**
 * Sign in an administrator using Email/Password and verify `claims.admin === true`.
 * Rejects and immediately signs out accounts lacking the admin custom claim.
 */
export async function signInAdmin(email, password) {
  var fbStatus = getFirebaseStatus();
  var auth = initializeAuthOnce();
  if (fbStatus.status === 'disabled' || !auth) {
    throw initError || createAuthError('firebase-unavailable', 'Firebase Authentication service is unavailable.');
  }

  if (globalThis.navigator && globalThis.navigator.onLine === false) {
    throw createAuthError('auth/network-request-failed', 'Browser is offline. Cannot sign in.');
  }

  var trimmedEmail = String(email || '').trim();
  var rawPassword = String(password || '');

  if (!trimmedEmail || !rawPassword) {
    throw createAuthError('auth/missing-credentials', 'Email and password are required.');
  }

  var credential = await signInWithEmailAndPassword(auth, trimmedEmail, rawPassword);
  var check = await verifyAdminClaim(credential.user, true);

  if (!check.ok || !check.isAdmin) {
    if (check.error) {
      throw check.error;
    }
    throw createAuthError(
      'auth/unauthorized-admin',
      'Account does not hold verified administrator privileges.'
    );
  }

  return {
    user: check.user,
    email: check.email,
    uid: check.uid,
    claims: check.claims
  };
}

/**
 * Sign out the active Firebase Auth session and clear legacy local session label if present.
 */
export async function signOutAdmin() {
  try {
    var key = globalThis.DARA && globalThis.DARA.config && globalThis.DARA.config.storageKeys
      ? globalThis.DARA.config.storageKeys.adminSessionLabel
      : 'dara_re_v1_demo_admin_view';
    if (globalThis.DARA && globalThis.DARA.storage) {
      globalThis.DARA.storage.remove(key);
    } else if (globalThis.localStorage) {
      globalThis.localStorage.removeItem(key);
    }
  } catch (err) {
    // Ignore storage restriction cleanly
  }

  var auth = initializeAuthOnce();
  if (auth) {
    await signOut(auth);
  }
}

/**
 * Observe auth state transitions across tabs or session expiry cleanly.
 * Returns an unsubscribe function.
 */
export function observeAdminAuthState(callback) {
  var auth = initializeAuthOnce();
  if (!auth || typeof callback !== 'function') {
    return function () {};
  }

  var firstEmission = true;
  return onAuthStateChanged(auth, function (user) {
    if (firstEmission) {
      firstEmission = false;
      return;
    }
    callback(user || null);
  });
}

const firebaseAuthBridge = Object.freeze({
  get initialized() { return Boolean(authInstance); },
  get error() { return initError; },
  getAuthInstance: function () { return authInstance; },
  getCurrentUser: getCurrentUser,
  waitForInitialUser: waitForInitialAuthUser,
  verifyAdminClaim: verifyAdminClaim,
  requireAdmin: requireAdmin,
  signIn: signInAdmin,
  signOut: signOutAdmin,
  onAuthChange: observeAdminAuthState
});

const daraNamespace = globalThis.DARA = globalThis.DARA || {};
daraNamespace.firebaseAuth = firebaseAuthBridge;

export default firebaseAuthBridge;
