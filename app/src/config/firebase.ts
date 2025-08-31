import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBtlJFz75z-1UFyaYpbWt9jWz92CfqUDm0",
  authDomain: "source-is-god-app.firebaseapp.com",
  projectId: "source-is-god-app",
  storageBucket: "source-is-god-app.firebasestorage.app",
  messagingSenderId: "291099875625",
  appId: "1:291099875625:web:170c366357c9de81363f38",
  measurementId: "G-VF19XSSC2K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const storage = getStorage(app);
export const auth = getAuth(app);
export default app;