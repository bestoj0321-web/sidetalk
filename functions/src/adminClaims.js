// Admin Claims - superAdmin만 관리자 권한 부여/회수 가능
const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { getAuth } = require("firebase-admin/auth");
const { logAdminAction } = require("./utils");

// 관리자 권한 부여
exports.setAdminClaim = onCall(async (request) => {
  // superAdmin 검증
  if (!request.auth?.token?.superAdmin) {
    throw new HttpsError("permission-denied", "superAdmin 권한이 필요합니다.");
  }

  const { email, uid: targetUid } = request.data;
  const auth = getAuth();

  let user;
  if (email) {
    user = await auth.getUserByEmail(email);
  } else if (targetUid) {
    user = await auth.getUser(targetUid);
  } else {
    throw new HttpsError("invalid-argument", "email 또는 uid를 입력해주세요.");
  }

  // Custom Claims 설정
  const currentClaims = user.customClaims || {};
  await auth.setCustomUserClaims(user.uid, { ...currentClaims, admin: true });

  // 관리자 로그 기록
  await logAdminAction({
    actionType: "setAdminClaim",
    targetType: "user",
    targetId: user.uid,
    afterData: { admin: true },
    actorUid: request.auth.uid,
    actorEmail: request.auth.token.email || "",
    actorRole: "superAdmin",
  });

  return { success: true, message: `${user.email || user.uid}에 admin 권한이 부여되었습니다.` };
});

// 관리자 권한 회수
exports.removeAdminClaim = onCall(async (request) => {
  if (!request.auth?.token?.superAdmin) {
    throw new HttpsError("permission-denied", "superAdmin 권한이 필요합니다.");
  }

  const { targetUid } = request.data;
  if (!targetUid) throw new HttpsError("invalid-argument", "targetUid를 입력해주세요.");

  const auth = getAuth();
  const user = await auth.getUser(targetUid);
  const currentClaims = user.customClaims || {};
  delete currentClaims.admin;
  await auth.setCustomUserClaims(targetUid, currentClaims);

  await logAdminAction({
    actionType: "removeAdminClaim",
    targetType: "user",
    targetId: targetUid,
    beforeData: { admin: true },
    afterData: { admin: false },
    actorUid: request.auth.uid,
    actorEmail: request.auth.token.email || "",
    actorRole: "superAdmin",
  });

  return { success: true, message: "admin 권한이 회수되었습니다." };
});
