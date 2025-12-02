# Firebase Auth + Cloud Functions Sample

このリポジトリは、**Firebase Authentication + Cloud Functions（認証付きAPI）** を最小構成で試すためのサンプルアプリです。

- フロントエンド：JavaScript（Docker / Nginx）
- バックエンド：Cloud Functions for Firebase
- 認証：Firebase Authentication

## 🚀 セットアップ手順

このサンプルを使用する場合は、**自分の Firebase プロジェクト**を用意してください。

### 1. Firebase プロジェクトを作成

1. https://console.firebase.google.com/ にログイン
2. プロジェクトを新規作成
3. 「Authentication」→「Sign-in method」→ Google を有効化
4. 「プロジェクトの設定」→「全般」→「Web アプリを追加」
5. 表示された Firebase 設定（`apiKey` など）をコピーしておく

---

## 📁 プロジェクト構成

```text
/
├── frontend/            # フロントエンド
│   ├── Dockerfile
│   ├── index.html
│   └── main.js
├── functions/           # バックエンド (Firebase Functions)
│   ├── index.js
│   └── package.json
├── firebase.json        # Firebase 設定
├── .firebaserc          # Firebase プロジェクトIDの設定
└── compose.yml          # フロント用 Docker 環境
```

## 🔧 2. Firebase CLI のセットアップ

```bash
npm install -g firebase-tools
firebase login
```

## 🔧 3. Firebase プロジェクトの紐付け

```bash
firebase init functions
```

## ✏️ 4. フロントの Firebase 設定を書き換える

`frontend/main.js` の冒頭にある Firebase 設定を、
自分の Firebase コンソールで取得した値に置き換えます。

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "XXXXXX",
  appId: "XXXXXX"
};

...

const PROJECT_ID = "YOUR_PROJECT_ID";

```

## 🧪 5. Functions をローカルエミュレータで起動

```bash
firebase emulators:start --only functions
```

アクセス例：

```
http://localhost:5001/YOUR_PROJECT_ID/us-central1/authCheck
```

## ☁ 6. Functions にデプロイ

```bash
firebase deploy
```

## 🐳 7. フロントエンドの Docker コンテナを起動

```bash
docker compose up --build
```

http://localhost:8080

## 🎉 8. 動作テスト

- 「Googleでログイン」ボタンを押して認証
- 「ログイン状態の検証」をクリック
- ログイン済み → HTTP 200
- 未ログイン／不正トークン → HTTP 401
