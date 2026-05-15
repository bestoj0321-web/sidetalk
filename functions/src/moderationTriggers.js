// Moderation Triggers - 신고 생성 시 reportCount 증가 및 자동 숨김
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { logSystemEvent } = require("./utils");

const db = getFirestore();

// 자동 숨김/검토 기준
const COMMENT_HIDE_THRESHOLD = 5;
const TOPIC_REVIEW_THRESHOLD = 10;

exports.onReportCreated = onDocumentCreated("reports/{reportId}", async (event) => {
  const report = event.data.data();
  const { targetType, targetId } = report;

  try {
    let collectionName;
    if (targetType === "comment") collectionName = "comments";
    else if (targetType === "topic") collectionName = "topics";
    else if (targetType === "proposal") collectionName = "proposedTopics";
    else return;

    const targetRef = db.doc(`${collectionName}/${targetId}`);

    // reportCount 증가
    await targetRef.update({ reportCount: FieldValue.increment(1) });

    // 업데이트된 문서 조회
    const updated = await targetRef.get();
    const data = updated.data();
    const reportCount = data.reportCount || 0;

    // 댓글: 5회 이상 → 자동 숨김
    if (targetType === "comment" && reportCount >= COMMENT_HIDE_THRESHOLD && data.status === "visible") {
      await targetRef.update({
        status: "hidden",
        hiddenReason: "신고 누적으로 자동 숨김 처리됨",
        moderatedAt: FieldValue.serverTimestamp(),
      });
      await logSystemEvent({
        eventType: "autoHideComment",
        targetType: "comment",
        targetId,
        message: `댓글이 신고 ${reportCount}회로 자동 숨김 처리됨`,
      });
    }

    // 주제/후보주제: 10회 이상 → 검토 필요
    if ((targetType === "topic" || targetType === "proposal") && reportCount >= TOPIC_REVIEW_THRESHOLD) {
      if (data.status === "active" || data.status === "pending") {
        await targetRef.update({ status: "reviewRequired" });
        await logSystemEvent({
          eventType: "autoReviewRequired",
          targetType,
          targetId,
          message: `${targetType}이 신고 ${reportCount}회로 검토 필요 상태로 전환`,
        });
      }
    }
  } catch (err) {
    console.error("onReportCreated 에러:", err);
  }
});
