// User Profile Triggers - 사용자 생성 시 프로필 자동 생성
const { beforeUserCreated } = require("firebase-functions/v2/identity");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

const db = getFirestore();

// Firebase Auth 사용자 생성 시 userProfiles 문서 생성
exports.onUserCreate = beforeUserCreated(async (event) => {
  const user = event.data;

  try {
    await db.doc(`userProfiles/${user.uid}`).set({
      uid: user.uid,
      isAnonymous: !user.email,
      role: "user",
      status: "active",
      commentCount: 0,
      proposalCount: 0,
      reportCount: 0,
      createdAt: FieldValue.serverTimestamp(),
      lastActiveAt: FieldValue.serverTimestamp(),
    });
  } catch (err) {
    console.error("userProfile 생성 실패:", err);
  }
});
