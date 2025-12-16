import {
  FIREBASE_API_KEY,
  FIREBASE_APP_ID,
  FIREBASE_AUTH_DOMAIN,
  FIREBASE_MESSAGING_SENDER_ID,
  FIREBASE_PROJECT_ID,
  FIREBASE_STORAGE_BUCKET,
} from '@env';

const fallback = '__REPLACE_ME__';

export const firebaseConfig = {
  apiKey: FIREBASE_API_KEY || fallback,
  authDomain: FIREBASE_AUTH_DOMAIN || 'localhost',
  projectId: FIREBASE_PROJECT_ID || fallback,
  storageBucket: FIREBASE_STORAGE_BUCKET || fallback,
  messagingSenderId: FIREBASE_MESSAGING_SENDER_ID || fallback,
  appId: FIREBASE_APP_ID || fallback,
};
