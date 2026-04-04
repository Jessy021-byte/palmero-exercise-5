import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDpIhK6mmCwZMpFgINE-g0Tl0UgPLWw2Jo",
  authDomain: "palmeroexercise7.firebaseapp.com",
  projectId: "palmeroexercise7",
  storageBucket: "palmeroexercise7.firebasestorage.app",
  messagingSenderId: "765256052553",
  appId: "1:765256052553:web:86415dda9e0d8b79ba7498",
  measurementId: "G-PMJV8EVDXM",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
