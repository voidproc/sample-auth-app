import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signOut
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

// === ここに Firebase コンソールからコピーした設定を貼る ===
const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
// ======================================================

// Firebase 初期化
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// DOM 取得
const userInfoEl = document.getElementById("user-info");
const loginBtn = document.getElementById("login");
const logoutBtn = document.getElementById("logout");
const appArea = document.getElementById("app-area");
const checkApiBtn = document.getElementById("check-api");
const apiResultEl = document.getElementById("api-result");

// ログインボタン
loginBtn.addEventListener("click", async () => {
  try {
    await signInWithPopup(auth, provider);
  } catch (e) {
    console.error(e);
    alert("ログインに失敗しました: " + e.message);
  }
});

// ログアウトボタン
logoutBtn.addEventListener("click", async () => {
  try {
    await signOut(auth);
  } catch (e) {
    console.error(e);
    alert("ログアウトに失敗しました: " + e.message);
  }
});

// 認証状態の変化を監視
onAuthStateChanged(auth, async (user) => {
  if (user) {
    // ログイン済み
    userInfoEl.textContent = `ログイン中: ${user.email || user.uid}`;
    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
    appArea.style.display = "block";
  } else {
    // 未ログイン
    userInfoEl.textContent = "ログインしていません";
    loginBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";
    appArea.style.display = "block";
    apiResultEl.textContent = "";
  }
});

// ================ Cloud Functions URL ================
const PROJECT_ID = "";
const EMULATOR_BASE = `http://localhost:5001/${PROJECT_ID}/us-central1`;
const PROD_BASE = "https://us-central1-" + PROJECT_ID + ".cloudfunctions.net";
const FUNCTIONS_BASE_URL = PROD_BASE;//EMULATOR_BASE;
// ======================================================

// ログイン状態チェックボタン押下イベント
checkApiBtn.addEventListener("click", async () => {
  apiResultEl.textContent = "呼び出し中...";

  const user = auth.currentUser;
  if (!user) {
    apiResultEl.textContent = "未ログインのため呼び出せません";
    return;
  }

  try {
    const idToken = await user.getIdToken();

    const res = await fetch(`${FUNCTIONS_BASE_URL}/authCheck`, {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    const text = `HTTP ${res.status}\n` + (await res.text());
    apiResultEl.textContent = text;

  } catch (e) {
    console.error(e);
    apiResultEl.textContent = "エラー: " + e.message;
    
  }
});