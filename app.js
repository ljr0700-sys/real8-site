// Firebase CDN 방식 (GitHub Pages 전용)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// 🔑 Firebase 설정 (본인 프로젝트)
const firebaseConfig = {
  apiKey: "AIzaSyDqQZGuhjjJwvnpsc3SxIYeVW6wLz4YBU",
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

// 확인 로그
console.log("🔥 Firebase 연결 성공", app.name);

