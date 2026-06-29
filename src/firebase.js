// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// analytics optional hai (chat app me zaroori nahi)
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDduCY8eYncZVoijgqTjab8tKecYewMz4s",
  authDomain: "chat-app-6e18c.firebaseapp.com",
  projectId: "chat-app-6e18c",
  storageBucket: "chat-app-6e18c.firebasestorage.app",
  messagingSenderId: "404156967392",
  appId: "1:404156967392:web:9bcc044eb44758c8482385",
  measurementId: "G-97GX3N20NL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Google Login Provider
export const googleProvider = new GoogleAuthProvider();

// Optional (agar analytics use karna ho)
export const analytics = getAnalytics(app);