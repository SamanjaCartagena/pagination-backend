// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';
import { getStorage } from "firebase/storage";// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDULnjVF6i82G4FuqXqESK5UT6SW9x0k8c",
  authDomain: "practice-c993d.firebaseapp.com",
  projectId: "practice-c993d",
  storageBucket: "practice-c993d.firebasestorage.app",
  messagingSenderId: "173002085840",
  appId: "1:173002085840:web:31181808cc9a2a148515d5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth=getAuth(app);
export const db= getFirestore(app);
export const storage = getStorage(app);