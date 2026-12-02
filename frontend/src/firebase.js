import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "automate-ai-91ca4.firebaseapp.com",
  projectId: "automate-ai-91ca4",
  storageBucket: "automate-ai-91ca4.firebasestorage.app",
  messagingSenderId: "443169971304",
  appId: "1:443169971304:web:4956d816b07e57e3bd2fdd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()