import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyA3chhOsSswiKXJzzAY-sA0SH-rrpH097M",
  authDomain: "jobtrackr-befdf.firebaseapp.com",
  projectId: "jobtrackr-befdf",
  storageBucket: "jobtrackr-befdf.firebasestorage.app",
  messagingSenderId: "877691084726",
  appId: "1:877691084726:web:015167a960fae7f34b6b17"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);