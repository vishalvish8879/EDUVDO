import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyBFFEqGHVN9ew9EhiHvbm4J0OumDG1NWpk",
  authDomain: "educationalvideo-39ccd.firebaseapp.com",
  projectId: "educationalvideo-39ccd",
  storageBucket: "educationalvideo-39ccd.firebasestorage.app",
  messagingSenderId: "145244387664",
  appId: "1:145244387664:web:4d4b1130d631d402025455",
};

const app = initializeApp(firebaseConfig);

// ✅ Firebase Auth
export const auth = getAuth(app);
export const db = getFirestore(app);