import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAZrPw6o2KPiuIizKYAZQHR5EsPy8pQz3I",
  authDomain: "batch-8-4-e-commerce-react-app.firebaseapp.com",
  projectId: "batch-8-4-e-commerce-react-app",
  storageBucket: "batch-8-4-e-commerce-react-app.firebasestorage.app",
  messagingSenderId: "1016595005178",
  appId: "1:1016595005178:web:5c5db7c1205a831cbc9343",
  measurementId: "G-58F120SH71"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);// every time  execution of project will redirect to this app  
export const db = getFirestore(app); //all the api keys will along with this const