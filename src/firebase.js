import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB4XzvDPC6shJyPadmdF4YdgP7YcHTMz9A",
  authDomain: "pet-simulator-9c706.firebaseapp.com",
  projectId: "pet-simulator-9c706",
  storageBucket: "pet-simulator-9c706.appspot.com",
  messagingSenderId: "244156820862",
  appId: "1:244156820862:web:e2516d899373a4589f172f",
  measurementId: "G-NMEFFPHSWC"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

signInAnonymously(auth)
  .then(() => console.log("Signed in anonymously ✅"))
  .catch((error) => console.error("Auth error ❌", error));
