// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from 'firebase/auth';
const firebaseConfig = {
    apiKey: "AIzaSyAmlBNX26b9qo2mWXufsy8a4U4Jaxo2z74",
    authDomain: "uzummarket-fdba0.firebaseapp.com",
    projectId: "uzummarket-fdba0",
    storageBucket: "uzummarket-fdba0.firebasestorage.app",
    messagingSenderId: "85690101738",
    appId: "1:85690101738:web:2f7afc9728f6d410bf0c93",
    measurementId: "G-81ZYX1RXY4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth()