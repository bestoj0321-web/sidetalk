// Cloud Functions 유틸리티
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

const db = getFirestore();

// 관리자 로그 기록
async function logAdminAction(data) {
  await db.collection("adminLogs").add({
    actionType: data.actionType,
    targetType: data.targetType,
    targetId: data.targetId,
    beforeData: data.beforeData || {},
    afterData: data.afterData || {},
    actorUid: data.actorUid,
    actorEmail: data.actorEmail || "",
    actorRole: data.actorRole || "admin",
    source: "cloud-function",
    ipAddress: "",
    userAgent: "",
    createdAt: FieldValue.serverTimestamp(),
  });
}

// 시스템 로그 기록
async function logSystemEvent(data) {
  await db.collection("systemLogs").add({
    eventType: data.eventType,
    targetType: data.targetType || "",
    targetId: data.targetId || "",
    message: data.message || "",
    metadata: data.metadata || {},
    source: data.source || "cloud-function",
    createdAt: FieldValue.serverTimestamp(),
  });
}

// admin claim 검증
function verifyAdmin(context) {
  if (!context.auth) throw new Error("로그인이 필요합니다.");
  if (!context.auth.token.admin) throw new Error("관리자 권한이 필요합니다.");
}

function verifySuperAdmin(context) {
  if (!context.auth) throw new Error("로그인이 필요합니다.");
  if (!context.auth.token.superAdmin) throw new Error("superAdmin 권한이 필요합니다.");
}

module.exports = { db, logAdminAction, logSystemEvent, verifyAdmin, verifySuperAdmin };
