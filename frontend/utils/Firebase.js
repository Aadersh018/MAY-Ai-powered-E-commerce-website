import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "may-ai-powered-e-com.firebaseapp.com",
  projectId: "may-ai-powered-e-com",
  storageBucket: "may-ai-powered-e-com.firebasestorage.app",
  messagingSenderId: "778528816884",
  appId: "1:778528816884:web:a8ef0419bd967cef5968a1"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };