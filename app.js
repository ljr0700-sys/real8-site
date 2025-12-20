// Firebase Web SDK (CDN, 모듈 방식)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Firebase 설정
const firebaseConfig = {
  apiKey: "여기에_Firebase에서_복사한_apiKey",
  authDomain: "real8-site.firebaseapp.com",
  projectId: "real8-site",
  storageBucket: "real8-site.appspot.com",
  messagingSenderId: "583075423842",
  appId: "1:583075423842:web:174f0eab965755ec3d933b",
  measurementId: "G-8XLWGE4QLF"
};

// Firebase 초기화
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 연결 확인용
console.log("Firebase 연결 OK", app.name);
