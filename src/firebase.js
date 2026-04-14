import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// TODO: GANTI KODE DI BAWAH INI DENGAN MILIK ANDA DARI FIREBASE CONSOLE
const firebaseConfig = {
  apiKey: "AIzaSyD1tpfxKnsM0RgHMNRMojyrnpQE7VC8xQw",
  authDomain: "suryatech-web.firebaseapp.com",
  projectId: "suryatech-web",
  storageBucket: "suryatech-web.firebasestorage.app",
  messagingSenderId: "1002175937558",
  appId: "1:1002175937558:web:2d394a2df248510ff10937",
  measurementId: "G-RY2Y59790C"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
// Ekspor Autentikasi dan Database agar bisa dipakai di komponen lain
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);