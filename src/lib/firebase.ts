import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB2SbEdIN_B7x6wDYdmbbqtd1RQOC-p-oA",
  authDomain: "gamified-habit-tracker-2a8da.firebaseapp.com",
  projectId: "gamified-habit-tracker-2a8da",
  storageBucket: "gamified-habit-tracker-2a8da.firebasestorage.app",
  messagingSenderId: "591932076539",
  appId: "1:591932076539:web:2007a1531fe77de1c6db5e"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});
const googleProvider = new GoogleAuthProvider();

export { app, auth, db, googleProvider };
