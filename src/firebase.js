// firebase.js
// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  getDoc,
  doc,
  writeBatch,
  addDoc,
  updateDoc,
  setDoc,
  query,
  where,
  onSnapshot,
  deleteDoc,
  limit,
  orderBy,
  startAfter,
  endBefore,
  limitToLast,
  getCountFromServer
} from "https://www.gstatic.com/firebasejs/10.11.1/firebase-firestore.js";

import {
  getAuth,
  onAuthStateChanged,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/10.11.1/firebase-auth.js";
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} from "https://www.gstatic.com/firebasejs/10.11.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyCB3SPeWiXo5gqS_KzqeUP4aRIqVkk-zo8",

  authDomain: "lostatcreekside.firebaseapp.com",

  projectId: "lostatcreekside",

  storageBucket: "lostatcreekside.firebasestorage.app",

  messagingSenderId: "777043573842",

  appId: "1:777043573842:web:08f1fd0bbff22667ac738b",

  measurementId: "G-2LYCSWPNCC",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export {
  db,
  auth,
  storage,
  collection,
  getDocs,
  getDoc,
  doc,
  writeBatch,
  onAuthStateChanged,
  signOut,
  addDoc,
  updateDoc,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  getAuth,
  getFirestore,
  setDoc,
  query,
  where,
  ref,
  uploadBytes,
  getDownloadURL,
  onSnapshot,
  deleteDoc,
  limit,
  orderBy,
  startAfter,
  endBefore,
  limitToLast,
  getCountFromServer
};
