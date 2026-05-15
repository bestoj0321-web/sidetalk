// Proposal Scheduler - 10분마다 후보 주제 자동 승인/만료 처리
const { onSchedule } = require("firebase-functions/v2/scheduler");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { logSystemEvent } = require("./utils");

const db = getFirestore();
const APPROVAL_THRESHOLD = 100;

exports.scheduledCheckProposals = onSchedule("every 10 minutes", async () => {
  const now = new Date();
  const proposalsRef = db.collection("proposedTopics");

  // pending 상태인 후보 주제만 조회
  const snapshot = await proposalsRef.where("status", "==", "pending").get();

  for (const doc of snapshot.docs) {
    const proposal = doc.data();
    const expiresAt = proposal.expiresAt?.toDate();

    if (!expiresAt) continue;

    // 아직 만료 시간 전이면 건너뛰기
    if (now < expiresAt) continue;

    try {
      if ((proposal.approvalCount || 0) >= APPROVAL_THRESHOLD) {
        // 승인 처리 - transaction으로 중복 방지
        await db.runTransaction(async (t) => {
          const freshDoc = await t.get(doc.ref);
          if (freshDoc.data().status !== "pending") return; // idempotent

          // 이미 같은 proposedTopicId로 생성된 topic이 있는지 확인
          const existing = await db.collection("topics")
            .where("proposedTopicId", "==", doc.id).limit(1).get();
          if (!existing.empty) return; // 중복 생성 방지

          // 후보 주제 승인 처리
          t.update(doc.ref, {
            status: "approved",
            approvedAt: FieldValue.serverTimestamp(),
          });

          // 메인 주제 생성
          const topicRef = db.collection("topics").doc();
          t.set(topicRef, {
            title: proposal.title,
            description: proposal.description,
            category: proposal.category,
            status: "active",
            agreeCount: 0,
            disagreeCount: 0,
            commentCount: 0,
            viewCount: 0,
            reportCount: 0,
            hotScore: 0,
            isHighlighted: false,
            proposedTopicId: doc.id,
            createdAt: FieldValue.serverTimestamp(),
            createdBy: proposal.createdBy || "",
            updatedAt: FieldValue.serverTimestamp(),
            hiddenReason: "",
            moderatedAt: null,
            moderatedBy: null,
          });
        });

        await logSystemEvent({
          eventType: "scheduledProposalApproved",
          targetType: "proposal",
          targetId: doc.id,
          message: `후보 주제가 자동 승인되었습니다. (찬성: ${proposal.approvalCount})`,
        });
      } else {
        // 만료 처리
        await db.runTransaction(async (t) => {
          const freshDoc = await t.get(doc.ref);
          if (freshDoc.data().status !== "pending") return;
          t.update(doc.ref, {
            status: "expired",
            expiredAt: FieldValue.serverTimestamp(),
          });
        });

        await logSystemEvent({
          eventType: "scheduledProposalExpired",
          targetType: "proposal",
          targetId: doc.id,
          message: `후보 주제가 만료되었습니다. (찬성: ${proposal.approvalCount})`,
        });
      }
    } catch (err) {
      console.error(`후보 주제 ${doc.id} 처리 실패:`, err);
    }
  }
});
