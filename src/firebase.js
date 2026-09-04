import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBTWD65FA9QoD3Ng5jhrXAXej3SnbmXomk",
  authDomain: "airbnb-clone-109de.firebaseapp.com",
  projectId: "airbnb-clone-109de",
  storageBucket: "airbnb-clone-109de.firebasestorage.app",
  messagingSenderId: "1025882440160",
  appId: "1:1025882440160:web:aa21cded0db43a6449eb85",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

// Firestore Database
export const db = getFirestore(app);