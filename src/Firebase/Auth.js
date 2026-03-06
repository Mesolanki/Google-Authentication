// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAxdAfUh9dVB58ckbNIUHg3LWTX2OCLN0A",
    authDomain: "fir-auth-71cf7.firebaseapp.com",
    projectId: "fir-auth-71cf7",
    storageBucket: "fir-auth-71cf7.firebasestorage.app",
    messagingSenderId: "428069294439",
    appId: "1:428069294439:web:ed5c39c7f1f74efa4c5fc2",
    measurementId: "G-SLTQ0LCSWJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth (app);
export const googleProvider = new GoogleAuthProvider();