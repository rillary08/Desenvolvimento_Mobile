import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Configuração do projeto Firebase (substitua pelos dados do Console Firebase)
const firebaseConfig = {
  apiKey: "AIzaSyBzS2GHL6Yf4LBrkqo90swV6N0V6AfVv8g",
  authDomain: "fauna-biomas.firebaseapp.com",
  projectId: "fauna-biomas",
  storageBucket: "fauna-biomas.firebasestorage.app",
  messagingSenderId: "775567653988",
  appId: "1:775567653988:web:f69b529d303b610fb3f371",
  measurementId: "G-VCGM5ECDYY"
};

const app = initializeApp(firebaseConfig);

// Persistência de sessão específica para web e dispositivos móveis
let auth;
if (Platform.OS === 'web') {
  auth = getAuth(app);
} else {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
}

const db = getFirestore(app);

export { app, auth, db };
