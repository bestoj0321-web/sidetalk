// Admin Actions - 관리자 Callable Functions
const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { verifyAdmin, logAdminAction } = require("./utils");

const db = getFirestore();

// 주제 상태 변경
exports.adminUpdateTopicStatus = onCall(async (request) => {
  verifyAdmin(request);
  const { topicId, status, reason } = request.data;
  if (!topicId || !status) throw new HttpsError("invalid-argument", "topicId와 status를 입력해주세요.");

  const ref = db.doc(`topics/${topicId}`);
  const before = (await ref.get()).data();
  await ref.update({ status, hiddenReason: reason || "", moderatedAt: FieldValue.serverTimestamp(), moderatedBy: request.auth.uid });
  await logAdminAction({ actionType: "updateTopicStatus", targetType: "topic", targetId: topicId, beforeData: { status: before.status }, afterData: { status }, actorUid: request.auth.uid, actorEmail: request.auth.token.email });
  return { success: true };
});

// 주제 HOT 토글
exports.adminToggleTopicHighlight = onCall(async (request) => {
  verifyAdmin(request);
  const { topicId } = request.data;
  const ref = db.doc(`topics/${topicId}`);
  const doc = await ref.get();
  const current = doc.data().isHighlighted || false;
  await ref.update({ isHighlighted: !current, moderatedAt: FieldValue.serverTimestamp(), moderatedBy: request.auth.uid });
  await logAdminAction({ actionType: current ? "removeHighlight" : "setHighlight", targetType: "topic", targetId: topicId, afterData: { isHighlighted: !current }, actorUid: request.auth.uid, actorEmail: request.auth.token.email });
  return { success: true, isHighlighted: !current };
});

// 주제 삭제
exports.adminDeleteTopic = onCall(async (request) => {
  verifyAdmin(request);
  const { topicId } = request.data;
  const ref = db.doc(`topics/${topicId}`);
  await ref.update({ status: "deleted", moderatedAt: FieldValue.serverTimestamp(), moderatedBy: request.auth.uid });
  await logAdminAction({ actionType: "deleteTopic", targetType: "topic", targetId: topicId, actorUid: request.auth.uid, actorEmail: request.auth.token.email });
  return { success: true };
});

// 주제 복구
exports.adminRestoreTopic = onCall(async (request) => {
  verifyAdmin(request);
  const { topicId } = request.data;
  await db.doc(`topics/${topicId}`).update({ status: "active", hiddenReason: "", moderatedAt: FieldValue.serverTimestamp(), moderatedBy: request.auth.uid });
  await logAdminAction({ actionType: "restoreTopic", targetType: "topic", targetId: topicId, actorUid: request.auth.uid, actorEmail: request.auth.token.email });
  return { success: true };
});

// 댓글 숨김
exports.adminHideComment = onCall(async (request) => {
  verifyAdmin(request);
  const { commentId, reason } = request.data;
  await db.doc(`comments/${commentId}`).update({ status: "hidden", hiddenReason: reason || "관리자 숨김 처리", moderatedAt: FieldValue.serverTimestamp(), moderatedBy: request.auth.uid });
  await logAdminAction({ actionType: "hideComment", targetType: "comment", targetId: commentId, actorUid: request.auth.uid, actorEmail: request.auth.token.email });
  return { success: true };
});

// 댓글 복구
exports.adminRestoreComment = onCall(async (request) => {
  verifyAdmin(request);
  const { commentId } = request.data;
  await db.doc(`comments/${commentId}`).update({ status: "visible", hiddenReason: "", moderatedAt: FieldValue.serverTimestamp(), moderatedBy: request.auth.uid });
  await logAdminAction({ actionType: "restoreComment", targetType: "comment", targetId: commentId, actorUid: request.auth.uid, actorEmail: request.auth.token.email });
  return { success: true };
});

// 댓글 삭제
exports.adminDeleteComment = onCall(async (request) => {
  verifyAdmin(request);
  const { commentId } = request.data;
  await db.doc(`comments/${commentId}`).update({ status: "deleted", moderatedAt: FieldValue.serverTimestamp(), moderatedBy: request.auth.uid });
  await logAdminAction({ actionType: "deleteComment", targetType: "comment", targetId: commentId, actorUid: request.auth.uid, actorEmail: request.auth.token.email });
  return { success: true };
});

// 후보 주제 강제 승인
exports.adminForceApproveProposal = onCall(async (request) => {
  verifyAdmin(request);
  const { proposalId } = request.data;
  const ref = db.doc(`proposedTopics/${proposalId}`);
  const proposal = (await ref.get()).data();

  await db.runTransaction(async (t) => {
    t.update(ref, { status: "approved", approvedAt: FieldValue.serverTimestamp(), moderatedAt: FieldValue.serverTimestamp(), moderatedBy: request.auth.uid });
    const topicRef = db.collection("topics").doc();
    t.set(topicRef, {
      title: proposal.title, description: proposal.description, category: proposal.category,
      status: "active", agreeCount: 0, disagreeCount: 0, commentCount: 0, viewCount: 0,
      reportCount: 0, hotScore: 0, isHighlighted: false, proposedTopicId: proposalId,
      createdAt: FieldValue.serverTimestamp(), createdBy: proposal.createdBy || "",
      updatedAt: FieldValue.serverTimestamp(), hiddenReason: "", moderatedAt: null, moderatedBy: null,
    });
  });

  await logAdminAction({ actionType: "forceApproveProposal", targetType: "proposal", targetId: proposalId, actorUid: request.auth.uid, actorEmail: request.auth.token.email });
  return { success: true };
});

// 후보 주제 강제 만료
exports.adminForceExpireProposal = onCall(async (request) => {
  verifyAdmin(request);
  const { proposalId } = request.data;
  await db.doc(`proposedTopics/${proposalId}`).update({ status: "expired", expiredAt: FieldValue.serverTimestamp(), moderatedAt: FieldValue.serverTimestamp(), moderatedBy: request.auth.uid });
  await logAdminAction({ actionType: "forceExpireProposal", targetType: "proposal", targetId: proposalId, actorUid: request.auth.uid, actorEmail: request.auth.token.email });
  return { success: true };
});

// 후보 주제 거절
exports.adminRejectProposal = onCall(async (request) => {
  verifyAdmin(request);
  const { proposalId } = request.data;
  await db.doc(`proposedTopics/${proposalId}`).update({ status: "rejected", rejectedAt: FieldValue.serverTimestamp(), moderatedAt: FieldValue.serverTimestamp(), moderatedBy: request.auth.uid });
  await logAdminAction({ actionType: "rejectProposal", targetType: "proposal", targetId: proposalId, actorUid: request.auth.uid, actorEmail: request.auth.token.email });
  return { success: true };
});
