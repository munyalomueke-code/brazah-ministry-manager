
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyDHhoHbJRayAoaMf0P-6N8nGk1uyc8cTHY",
  authDomain: "brazah-ministry-manager.firebaseapp.com",
  projectId: "brazah-ministry-manager",
  storageBucket: "brazah-ministry-manager.firebasestorage.app",
  messagingSenderId: "752234397909",
  appId: "1:752234397909:web:9e761381e3475aa228625c",
  measurementId: "G-NNS5QQD8C0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
