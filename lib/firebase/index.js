// Import Firestore and Auth
import { getFirestore } from "firebase/firestore";
/// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBOB4Rvzd0ksxAYRsdXIVp_3k91R55cH5E",
  authDomain: "finance-tracker-ff617.firebaseapp.com",
  projectId: "finance-tracker-ff617",
  storageBucket: "finance-tracker-ff617.appspot.com",
  messagingSenderId: "256545713989",
  appId: "1:256545713989:web:73eb614c203769f10e982c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
