// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase config (replace with your own)
const firebaseConfig = {
    apiKey: "AIzaSyCDla_7SioPJFWSbqn5DQZBRW4gZ55ecEc",
    authDomain: "clinic-app-4329a.firebaseapp.com",
    projectId: "clinic-app-4329a",
    storageBucket: "clinic-app-4329a.firebasestorage.app",
    messagingSenderId: "205732000920",
    appId: "1:205732000920:web:8436209f4e442b4ccf0ced",
    measurementId: "G-K489N82Z1T"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);