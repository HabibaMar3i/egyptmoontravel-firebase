// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAuU8Kdk4sMk0Sh0YVz1Lmhh3c-KWwPacY",
  authDomain: "egyptmoontravel-25.firebaseapp.com",
  projectId: "egyptmoontravel-25",
  storageBucket: "egyptmoontravel-25.firebasestorage.app",
  messagingSenderId: "982810306465",
  appId: "1:982810306465:web:9cefac400a4b93e8f28de0",
  measurementId: "G-1DHZ0CVP4M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app)

export { db }
export { auth };