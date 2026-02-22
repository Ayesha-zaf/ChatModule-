// Import the functions you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your firebase config object (from Step 1)
const firebaseConfig = {
  apiKey: "AIzaSyDCz0BsMOylYoEqBxDNSRqrXX8J72xx_sE",
  authDomain: "chatmodule-b30ab.firebaseapp.com",
  projectId: "chatmodule-b30ab",
  storageBucket: "chatmodule-b30ab.firebasestorage.app",
  messagingSenderId: "49771849935",
  appId: "1:49771849935:web:b394dd49343ea3bb40afba"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth & Firestore instances
export const auth = getAuth(app);
export const db = getFirestore(app);