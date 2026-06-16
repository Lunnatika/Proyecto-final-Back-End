import { initializeApp } from "firebase/app"; // Importamos la función para inicializar Firebase
import { getFirestore } from "firebase/firestore";
import 'dotenv/config'; // Esto permite que el archivo lea tu .env

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID
};

// Inicializamos Firebase con la configuración de nuestro .env
const app = initializeApp(firebaseConfig);

// Inicializamos y exportamos la base de datos Firestore
export const db = getFirestore(app);