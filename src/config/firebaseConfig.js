// Importe as funções necessárias do SDK do Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Suas credenciais do Firebase que você copiou do site
const firebaseConfig = {

  apiKey: "AIzaSyCkNB_XOLB8-u-vuX6QXwAv7T1Ci1WRe1I",

  authDomain: "sistemaalerta-59e2a.firebaseapp.com",

  projectId: "sistemaalerta-59e2a",

  storageBucket: "sistemaalerta-59e2a.firebasestorage.app",

  messagingSenderId: "773055805645",

  appId: "1:773055805645:web:2032cd3e567117a8f6d184"

}; 

// Inicialize o Firebase
const app = initializeApp(firebaseConfig);

// Exporte os serviços do Firebase que vamos usar no aplicativo
export const auth = getAuth(app);
export const db = getFirestore(app);