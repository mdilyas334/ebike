import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBoq2xYvL3rLZ1uXn86n_vlO2ydSECbo4A",
  authDomain: "ebike-334.firebaseapp.com",
  projectId: "ebike-334",
  storageBucket: "ebike-334.firebasestorage.app",
  messagingSenderId: "736281572170",
  appId: "1:736281572170:web:3ab7c02242a3b978d507b3",
  measurementId: "G-05JKZTF03B"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);