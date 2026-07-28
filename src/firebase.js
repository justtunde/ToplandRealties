// ============================================================
// FIREBASE CONFIGURATION — ToplandRealties
// ============================================================
// HOW TO SET UP:
// 1. Go to https://console.firebase.google.com/
// 2. Create a new project (or use an existing one)
// 3. Add a Web App to your project
// 4. Copy the config values and paste them below
// 5. Enable Firestore Database in the Firebase Console
// 6. Create a "properties" collection and an "inquiries" collection
// ============================================================

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_AUTH_DOMAIN_HERE",
  projectId: "YOUR_PROJECT_ID_HERE",
  storageBucket: "YOUR_STORAGE_BUCKET_HERE",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID_HERE",
  appId: "YOUR_APP_ID_HERE",
};

// Check if Firebase is configured (not using placeholder values)
export const isFirebaseConfigured = !firebaseConfig.apiKey.startsWith("YOUR_");

let app = null;
let db = null;

if (isFirebaseConfigured) {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

export { db };
export default app;
