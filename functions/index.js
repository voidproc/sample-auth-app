const functions = require("firebase-functions");
const admin = require("firebase-admin");
const cors = require("cors");

// Admin SDK
admin.initializeApp();

// CORS 設定
const corsHandler = cors({
  origin: [
    "http://localhost:8080",        // Dockerフロント
    // "https://<host-name>.web.app",  // 本番 Hosting ドメイン
  ],
});

// 共通のトークン検証ヘルパー
async function getUserFromRequest(req) {
  const authHeader = req.headers.authorization || "";
  const match = authHeader.match(/^Bearer (.+)$/);

  if (!match) {
    throw new Error("ログイントークンがありません.");
  }

  const idToken = match[1];

  // Firebase Auth の ID トークンを検証
  const decoded = await admin.auth().verifyIdToken(idToken);

  return {
    uid: decoded.uid,
    email: decoded.email,
    decoded,
  };
}

// ★ ログイン状態のチェック
exports.authCheck = functions.https.onRequest(async (req, res) => {
  corsHandler(req, res, async () => {
    try {
      const user = await getUserFromRequest(req);
      
      // ここまで来たらログイン済み確定

      res.json({
        status: "auth-ok-from-functions",
        uid: user.uid,
        email: user.email || null,
        message: 'サーバー側でログイン済みを検証しました.',
      });

    } catch (err) {
      console.error("Auth error:", err.message);
      res.status(401).json({ error: "Unauthorized" });

    }
  });
});
