// 관리자 서비스
import { db } from './firebase';
import { collection, getDocs, query, where, orderBy, limit, getCountFromServer } from 'firebase/firestore';
import * as callable from './callableService';

// 대시보드 Summary 데이터
export async function getAdminSummary() {
  try {
    const [topics, proposals, comments, reports] = await Promise.all([
      getCollectionCounts('topics'),
      getProposalCounts(),
      getCommentCounts(),
      getCountFromServer(query(collection(db, 'reports'))),
    ]);
    return { ...topics, ...proposals, ...comments, totalReports: reports.data().count };
  } catch (err) {
    console.error('Summary 로드 실패:', err);
    return {};
  }
}

async function getCollectionCounts(col) {
  const activeQ = query(collection(db, col), where('status', '==', 'active'));
  const hotQ = query(collection(db, col), where('isHighlighted', '==', true));
  const [active, hot] = await Promise.all([
    getCountFromServer(activeQ),
    getCountFromServer(hotQ),
  ]);
  return { activeTopics: active.data().count, hotTopics: hot.data().count };
}

async function getProposalCounts() {
  const pending = await getCountFromServer(query(collection(db, 'proposedTopics'), where('status', '==', 'pending')));
  const approved = await getCountFromServer(query(collection(db, 'proposedTopics'), where('status', '==', 'approved')));
  const expired = await getCountFromServer(query(collection(db, 'proposedTopics'), where('status', '==', 'expired')));
  return { pendingProposals: pending.data().count, approvedProposals: approved.data().count, expiredProposals: expired.data().count };
}

async function getCommentCounts() {
  const total = await getCountFromServer(query(collection(db, 'comments')));
  const hidden = await getCountFromServer(query(collection(db, 'comments'), where('status', '==', 'hidden')));
  return { totalComments: total.data().count, hiddenComments: hidden.data().count };
}

// 관리자용 목록 조회
export async function getAllTopicsForAdmin() {
  const q = query(collection(db, 'topics'), orderBy('createdAt', 'desc'), limit(50));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getAllProposalsForAdmin() {
  const q = query(collection(db, 'proposedTopics'), orderBy('createdAt', 'desc'), limit(50));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getAllCommentsForAdmin() {
  const q = query(collection(db, 'comments'), orderBy('createdAt', 'desc'), limit(100));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getAdminLogs() {
  const q = query(collection(db, 'adminLogs'), orderBy('createdAt', 'desc'), limit(50));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getSystemLogs() {
  const q = query(collection(db, 'systemLogs'), orderBy('createdAt', 'desc'), limit(50));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// Callable 래퍼 (에러 핸들링 포함)
export { callable };
