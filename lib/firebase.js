  import { getApp, getApps, initializeApp } from 'firebase/app';
  
  const firebaseConfig = {
    apiKey: "AIzaSyDLypzy5Iago3tpvyhg33taVSRL9kaXWMo",
    authDomain: "fireroad053.firebaseapp.com",
    databaseURL: "https://fireroad053-default-rtdb.firebaseio.com",
    projectId: "fireroad053",
    storageBucket: "fireroad053.appspot.com",
    messagingSenderId: "866423312668",
    appId: "1:866423312668:web:5fa84dadb0e6e393e9ead9",
    measurementId: "G-W64TDQZZNZ"
  };

  export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);