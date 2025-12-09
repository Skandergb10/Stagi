// firebase.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, updateDoc,getDoc, setDoc } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-storage.js";

// Configuration Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAu62z6MVAjA8_ccOSiTQVj3yHkhJk3fXQ",
  authDomain: "stagi-6f45a.firebaseapp.com",
  projectId: "stagi-6f45a",
  storageBucket: "stagi-6f45a.appspot.com",
  messagingSenderId: "103186314128",
  appId: "1:103186314128:web:cf9e2ccb2b9a31e961b915",
  measurementId: "G-33YTT2ZK4B",
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);  // Initialiser Firestore
const storage = getStorage(app); // Initialiser Firebase Storage

// Exporter les méthodes nécessaires
export { auth, db, createUserWithEmailAndPassword, signInWithEmailAndPassword, collection, addDoc, storage, ref, uploadBytesResumable, getDownloadURL, getDocs, deleteDoc, doc, updateDoc, getDoc, setDoc};
