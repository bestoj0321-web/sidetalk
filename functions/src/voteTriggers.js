// Vote Triggers - 투표 생성 시 count 자동 증가
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { logSystemEvent } = require("./utils");

const db = getFirestore();

exports.onVoteCreated = onDocumentCreated("votes/{voteId}", async (event) => {
  const vote = event.data.data();
  const { targetType, targetId, voteType } = vote;

  try {
    if (targetType === "topic") {
      const field = voteType === "agree" ? "agreeCount" : "disagreeCount";
      await db.doc(`topics/${targetId}`).update({ [field]: FieldValue.increment(1) });
    } else if (targetType === "proposal") {
      await db.doc(`proposedTopics/${targetId}`).update({ approvalCount: FieldValue.increment(1) });
    } else if (targetType === "comment") {
      await db.doc(`comments/${targetId}`).update({ likeCount: FieldValue.increment(1) });
    }
  } catch (err) {
    console.error("onVoteCreated 에러:", err);
    await logSystemEvent({
      eventType: "voteCountError",
      targetType,
      targetId,
      message: `투표 count 증가 실패: ${err.message}`,
    });
  }
});
