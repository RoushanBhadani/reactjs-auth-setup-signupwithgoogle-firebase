// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA75vGKulFY1O9_HmcSY37oiTrJS7L9vmQ",
  authDomain: "login-843e5.firebaseapp.com",
  projectId: "login-843e5",
  storageBucket: "login-843e5.firebasestorage.app",
  messagingSenderId: "10338971231",
  appId: "1:10338971231:web:710420de056ee3edcc35ea"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth();
export const db = getFirestore(app)
export default app;