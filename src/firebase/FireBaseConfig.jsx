import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import app from "../firebaseConfig";
import { getAuth } from "firebase/auth";

const auth = getAuth(app);

const firebaseConfig = {
  apiKey: "AIzaSyCINgXyy7HRDI1VkIh5tzoZybhmT1sh1fk",
  authDomain: "hireflowai-bcbea.firebaseapp.com",
  projectId: "hireflowai-bcbea",
  storageBucket: "hireflowai-bcbea.firebasestorage.app",
  messagingSenderId: "815010089354",
  appId: "1:815010089354:web:2dabc794a477b123e66073",
  measurementId: "G-8S8RCRLB25"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;