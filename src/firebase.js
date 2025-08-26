import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyACyf8KGek9SljliPeswENGrc9ZlrT-vv4",
  authDomain: "app-qrcode-737fc.firebaseapp.com",
  projectId: "app-qrcode-737fc",
  storageBucket: "app-qrcode-737fc.firebasestorage.app",
  messagingSenderId: "1027825772248",
  appId: "1:1027825772248:web:f092f09a359988823bd9ad",
  measurementId: "G-D7GW8577GZ"
};

// Initialisation de Firebase
const app = initializeApp(firebaseConfig);

// Export de l'authentification pour l’utiliser ailleurs
export const auth = getAuth(app);

// Export de Firestore pour l’utiliser ailleurs
export const db = getFirestore(app);
