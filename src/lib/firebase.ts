import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDngB1HprQ4_GiLfnar08Jr_4k6sM3dJzc",
    authDomain: "online-notes-app-1ca67.firebaseapp.com",
    projectId: "online-notes-app-1ca67",
    storageBucket: "online-notes-app-1ca67.firebasestorage.app",
    messagingSenderId: "344610187604",
    appId: "1:344610187604:web:c95cc966112a1451b780c1",
    measurementId: "G-R17118MNBV"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
