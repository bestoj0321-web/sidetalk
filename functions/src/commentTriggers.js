// Comment Triggers - 댓글 생성 시 topic commentCount 및 userProfile 업데이트
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

const db = getFirestore();

exports.onCommentCreated = onDocumentCreated("comments/{commentId}", async (event) => {
  const comment = event.data.data();
  const { topicId, createdBy } = comment;

  try {
    // topic commentCount 증가
    if (topicId) {
      await db.doc(`topics/${topicId}`).update({ commentCount: FieldValue.increment(1) });
    }

    // userProfile commentCount 증가
    if (createdBy) {
      const profileRef = db.doc(`userProfiles/${createdBy}`);
      const profile = await profileRef.get();
      if (profile.exists) {
        await profileRef.update({
          commentCount: FieldValue.increment(1),
          lastActiveAt: FieldValue.serverTimestamp(),
        });
      }
    }
  } catch (err) {
    console.error("onCommentCreated 에러:", err);
  }
});
