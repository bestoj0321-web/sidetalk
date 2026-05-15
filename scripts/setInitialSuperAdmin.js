// 최초 superAdmin 설정 스크립트
// 사용법: node scripts/setInitialSuperAdmin.js
//
// 주의사항:
// 1. Firebase 서비스 계정 키가 필요합니다
// 2. 서비스 계정 키는 절대 GitHub에 업로드하지 마세요
// 3. .gitignore에 서비스 계정 키 파일을 추가하세요
// 4. 이 스크립트는 최초 1회만 실행합니다

const { initializeApp, cert } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

// ===== 설정 =====
// 서비스 계정 키 경로 (Firebase Console > 프로젝트 설정 > 서비스 계정에서 다운로드)
const SERVICE_ACCOUNT_PATH = "./serviceAccountKey.json";

// superAdmin으로 설정할 이메일
const ADMIN_EMAIL = "your-admin@example.com";
// ================

async function main() {
  try {
    // Firebase Admin SDK 초기화
    const serviceAccount = require(SERVICE_ACCOUNT_PATH);
    initializeApp({ credential: cert(serviceAccount) });

    const auth = getAuth();

    // 이메일로 사용자 조회
    const user = await auth.getUserByEmail(ADMIN_EMAIL);
    console.log(`사용자 찾음: ${user.uid} (${user.email})`);

    // Custom Claims 설정
    await auth.setCustomUserClaims(user.uid, {
      admin: true,
      superAdmin: true,
    });

    console.log(`✅ ${ADMIN_EMAIL}에 admin + superAdmin 권한이 부여되었습니다.`);
    console.log("");
    console.log("⚠️  해당 사용자는 로그아웃 후 재로그인하거나 토큰을 새로고침해야 합니다.");
    console.log("");

    // 확인
    const updated = await auth.getUser(user.uid);
    console.log("현재 Custom Claims:", updated.customClaims);
  } catch (err) {
    console.error("❌ 오류:", err.message);
    if (err.code === "auth/user-not-found") {
      console.log(`\n${ADMIN_EMAIL}로 Firebase Auth에 먼저 가입해야 합니다.`);
      console.log("Firebase Console > Authentication > 사용자 추가에서 이메일/비밀번호로 계정을 생성하세요.");
    }
  }
}

main();
