import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDa3WxsI3IyWAwQPkBNS7mkK1cshDxNrj8",
  authDomain: "jharkoquest.firebaseapp.com",
  projectId: "jharkoquest",
  storageBucket: "jharkoquest.firebasestorage.app",
  messagingSenderId: "360141731314",
  appId: "1:360141731314:web:3affbe304f984e2d89676b",
  measurementId: "G-BF3XRSKBNY"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;