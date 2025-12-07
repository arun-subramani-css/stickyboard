import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAKim9pm3SHZ6YIv9mcglSQrSGYQETS4eE",
  authDomain: "stickyboard-3580f.firebaseapp.com",
  projectId: "stickyboard-3580f",
  storageBucket: "stickyboard-3580f.firebasestorage.app",
  messagingSenderId: "558234150644",
  appId: "1:558234150644:web:21e2da8fa40d4aa223a0a1",
  measurementId: "G-KT2QSESPX5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Firebase Analytics
// Only initialize analytics in browser environment (not during SSR)
let analytics = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}
export { analytics };

export default app;

