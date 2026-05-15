// 테스트 데이터 삽입 스크립트
// 사용법: node scripts/seedFirestore.js

const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore, Timestamp, FieldValue } = require("firebase-admin/firestore");

const SERVICE_ACCOUNT_PATH = "./serviceAccountKey.json";

async function main() {
  const serviceAccount = require(SERVICE_ACCOUNT_PATH);
  initializeApp({ credential: cert(serviceAccount) });
  const db = getFirestore();

  console.log("🌱 테스트 데이터 삽입 시작...\n");

  const categories = ["society", "work", "technology", "culture", "lifestyle", "education", "economy", "environment", "health", "relationship"];
  const topicData = [
    { title: "회사에서 재택근무는 계속 유지되어야 할까?", desc: "재택근무 유지에 대한 공감과 비판 의견을 나누는 주제입니다.", cat: "work", agree: 120, disagree: 85, comments: 40, hot: true },
    { title: "AI가 만든 콘텐츠도 저작권을 인정해야 할까?", desc: "AI 생성물의 저작권 인정 여부에 대한 토론 주제입니다.", cat: "technology", agree: 200, disagree: 150, comments: 80, hot: true },
    { title: "대학 졸업장이 여전히 중요할까?", desc: "학력의 가치에 대해 논의합니다.", cat: "education", agree: 90, disagree: 110, comments: 55, hot: true },
    { title: "SNS 실명제를 도입해야 할까?", desc: "SNS 실명제 찬반 토론입니다.", cat: "society", agree: 60, disagree: 140, comments: 30, hot: false },
    { title: "채식주의가 환경 보호에 실질적으로 도움이 될까?", desc: "채식과 환경의 관계를 논의합니다.", cat: "environment", agree: 75, disagree: 45, comments: 20, hot: false },
    { title: "주 4일 근무제가 생산성을 높일까?", desc: "근무 시간 단축과 생산성의 관계.", cat: "work", agree: 180, disagree: 30, comments: 45, hot: false },
    { title: "현금 없는 사회가 바람직할까?", desc: "디지털 결제만으로 충분한지.", cat: "economy", agree: 95, disagree: 85, comments: 35, hot: false },
    { title: "반려동물 등록제를 강화해야 할까?", desc: "반려동물 관련 정책 논의.", cat: "lifestyle", agree: 130, disagree: 40, comments: 25, hot: false },
    { title: "K-콘텐츠의 글로벌 확장은 긍정적인가?", desc: "한류의 글로벌 확산에 대한 다양한 시각.", cat: "culture", agree: 160, disagree: 20, comments: 15, hot: false },
    { title: "정신건강 상담을 의무화해야 할까?", desc: "정신건강 관리의 필요성.", cat: "health", agree: 110, disagree: 50, comments: 28, hot: false },
  ];

  // Topics
  const topicIds = [];
  for (let i = 0; i < topicData.length; i++) {
    const t = topicData[i];
    const ref = await db.collection("topics").add({
      title: t.title, description: t.desc, category: t.cat, status: "active",
      agreeCount: t.agree, disagreeCount: t.disagree, commentCount: t.comments,
      viewCount: Math.floor(Math.random() * 2000) + 100, reportCount: 0,
      hotScore: t.agree + t.disagree + t.comments * 2, isHighlighted: t.hot,
      proposedTopicId: null, createdAt: FieldValue.serverTimestamp(),
      createdBy: "seed_user", updatedAt: FieldValue.serverTimestamp(),
      hiddenReason: "", moderatedAt: null, moderatedBy: null,
    });
    topicIds.push(ref.id);
    console.log(`  ✅ Topic: ${t.title.substring(0, 30)}...`);
  }

  // Proposals
  const proposalTitles = [
    "무인 매장 확대가 일자리에 미치는 영향은?",
    "초등학생 스마트폰 사용을 제한해야 할까?",
    "공공장소 CCTV 확대는 필요한가?",
    "게임 셧다운제를 폐지해야 할까?",
    "기본소득제를 도입해야 할까?",
  ];

  for (let i = 0; i < proposalTitles.length; i++) {
    const approvalCount = i === 3 ? 99 : Math.floor(Math.random() * 50);
    const status = i === 4 ? "expired" : "pending";
    await db.collection("proposedTopics").add({
      title: proposalTitles[i], description: `${proposalTitles[i]}에 대한 토론 주제입니다.`,
      category: categories[i % categories.length], reason: "최근 이슈가 되고 있어 토론이 필요합니다.",
      approvalCount, reportCount: 0, status,
      createdAt: FieldValue.serverTimestamp(),
      expiresAt: Timestamp.fromDate(new Date(Date.now() + (status === "expired" ? -1000 : 24 * 60 * 60 * 1000))),
      createdBy: "seed_user", approvedAt: null, expiredAt: status === "expired" ? FieldValue.serverTimestamp() : null,
      rejectedAt: null, moderatedAt: null, moderatedBy: null,
    });
    console.log(`  ✅ Proposal: ${proposalTitles[i].substring(0, 30)}...`);
  }

  // Comments
  const animals = ["고래", "사자", "토끼", "펭귄", "호랑이", "코끼리", "판다", "여우", "늑대", "독수리"];
  const sides = ["agree", "disagree"];
  for (let i = 0; i < 50; i++) {
    const topicId = topicIds[i % topicIds.length];
    const side = sides[i % 2];
    const reportCount = i < 5 ? Math.floor(Math.random() * 8) + 3 : 0;
    const status = i < 3 ? "hidden" : "visible";
    await db.collection("comments").add({
      topicId, side, content: `이것은 테스트 ${side === "agree" ? "공감" : "비판"} 댓글 #${i + 1}입니다.`,
      likeCount: Math.floor(Math.random() * 20), reportCount, status,
      hiddenReason: status === "hidden" ? "신고 누적으로 자동 숨김 처리됨" : "",
      createdAt: FieldValue.serverTimestamp(), createdBy: `seed_user_${i}`,
      anonymousName: `익명${animals[i % animals.length]}${100 + i}`,
      updatedAt: FieldValue.serverTimestamp(), moderatedAt: null, moderatedBy: null,
    });
  }
  console.log("  ✅ Comments: 50개 생성 (신고 5개, 숨김 3개 포함)");

  // Admin/System Logs
  await db.collection("adminLogs").add({ actionType: "setHighlight", targetType: "topic", targetId: topicIds[0], beforeData: {}, afterData: { isHighlighted: true }, actorUid: "admin_seed", actorEmail: "admin@example.com", actorRole: "admin", source: "seed", ipAddress: "", userAgent: "", createdAt: FieldValue.serverTimestamp() });
  await db.collection("systemLogs").add({ eventType: "scheduledProposalCheck", targetType: "proposal", targetId: "seed", message: "스케줄러 테스트 로그", metadata: {}, source: "seed-script", createdAt: FieldValue.serverTimestamp() });
  console.log("  ✅ Logs: adminLogs 1개, systemLogs 1개");

  console.log("\n🎉 테스트 데이터 삽입 완료!");
}

main().catch(console.error);
