// 테스트 데이터 삭제 스크립트
// 사용법: node scripts/clearTestData.js

const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

const SERVICE_ACCOUNT_PATH = "./serviceAccountKey.json";

async function deleteCollection(db, collectionPath) {
  const snapshot = await db.collection(collectionPath).limit(500).get();
  if (snapshot.empty) return 0;
  const batch = db.batch();
  snapshot.docs.forEach(doc => batch.delete(doc.ref));
  await batch.commit();
  return snapshot.size;
}

async function main() {
  const serviceAccount = require(SERVICE_ACCOUNT_PATH);
  initializeApp({ credential: cert(serviceAccount) });
  const db = getFirestore();

  console.log("🗑️  테스트 데이터 삭제 시작...\n");

  const collections = ["topics", "comments", "proposedTopics", "votes", "reports", "adminLogs", "systemLogs"];

  for (const col of collections) {
    let total = 0;
    let deleted;
    do {
      deleted = await deleteCollection(db, col);
      total += deleted;
    } while (deleted > 0);
    console.log(`  ✅ ${col}: ${total}개 삭제`);
  }

  console.log("\n🎉 테스트 데이터 삭제 완료!");
}

main().catch(console.error);
