import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { isSupported, getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyAZmA5idQUy_r38yIR2n-Fp0FmQMeySbns",
    authDomain: "pasportticket.firebaseapp.com",
    projectId: "pasportticket",
    storageBucket: "pasportticket.firebasestorage.app",
    messagingSenderId: "256840707774",
    appId: "1:256840707774:web:aa809e4553d8a0fd3038ef",
    measurementId: "G-S3EMFCZT3M",
};

// Init Firebase
const app = initializeApp(firebaseConfig);

// Firestore
export const db = getFirestore(app);

// Analytics (only enable if supported)
isSupported().then((yes) => {
    if (yes) {
        getAnalytics(app);
    }
});
