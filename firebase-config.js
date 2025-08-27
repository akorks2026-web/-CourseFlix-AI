// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCMTsgAL83pJIV5dBBRTcF7he3ERKPJVEg",
  authDomain: "courseflix-ai-5b804.firebaseapp.com",
  projectId: "courseflix-ai-5b804",
  storageBucket: "courseflix-ai-5b804.firebasestorage.app",
  messagingSenderId: "344665161646",
  appId: "1:344665161646:web:df8046c82a3a87d8dcd23f"
};

// Initialize Firebase (for browsers)
if (typeof window !== 'undefined' && typeof firebase !== 'undefined') {
  firebase.initializeApp(firebaseConfig);
  
  // Initialize services
  const db = firebase.firestore();
  const auth = firebase.auth();
  // Remove storage for now as it's not loaded
  
  // Make available globally
  window.db = db;
  window.auth = auth;
  
  console.log('🔥 Firebase initialized successfully!');
} else {
  console.log('⚠️ Firebase not loaded yet or running in non-browser environment');
}