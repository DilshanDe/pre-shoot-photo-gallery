import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCC2schv3IQ_zSvc0VqelKdh6U9IMdL7xE",
  authDomain: "wedding-gallery-b653b.firebaseapp.com",
  projectId: "wedding-gallery-b653b",
  storageBucket: "wedding-gallery-b653b.firebasestorage.app",
  messagingSenderId: "61905834282",
  appId: "1:61905834282:web:ae008135efb92a260f8e53",
  measurementId: "G-PQ01HM2HJX"
};

// Initialize Firebase
let app;
let storage;
let db;

try {
  console.log('🔥 Initializing Firebase...');
  app = initializeApp(firebaseConfig);
  console.log('✅ Firebase App initialized:', app.name);
  
  storage = getStorage(app);
  console.log('✅ Firebase Storage initialized:', storage.app.name);
  
  db = getFirestore(app);
  console.log('✅ Firestore Database initialized:', db.app.name);
  
  console.log('🎉 All Firebase services ready!');
} catch (error) {
  console.error('❌ Firebase initialization error:', error);
}

export { storage, db, app };
export default app;