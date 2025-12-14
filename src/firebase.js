// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDnc6wosjsp9dSUZ3jEob-Tm_CnR6mZdic",
  authDomain: "database-7abc9.firebaseapp.com",
  projectId: "database-7abc9",
  storageBucket: "database-7abc9.firebasestorage.app",
  messagingSenderId: "634156043152",
  appId: "1:634156043152:web:9eb5e6fdb9be17389d4115",
  measurementId: "G-7KEJ0R8M24"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
