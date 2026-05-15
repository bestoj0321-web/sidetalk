// 신고 서비스 - deterministic document ID로 중복 방지
import { db } from './firebase';
import { doc, getDoc, setDoc, getDocs, collection, query, where, orderBy, serverTimestamp } from 'firebase/firestore';

const REPORTS = 'reports';

function getReportDocId(targetType, targetId, userId) {
  return `report_${targetType}_${targetId}_${userId}`;
}

export async function hasUserReported(targetType, targetId, userId) {
  const docId = getReportDocId(targetType, targetId, userId);
  const docRef = doc(db, REPORTS, docId);
  const snapshot = await getDoc(docRef);
  return snapshot.exists();
}

export async function createReport(targetType, targetId, reason, detail, userId) {
  const docId = getReportDocId(targetType, targetId, userId);
  const reportRef = doc(db, REPORTS, docId);

  const existing = await getDoc(reportRef);
  if (existing.exists()) {
    throw new Error('DUPLICATE_REPORT');
  }

  await setDoc(reportRef, {
    id: docId,
    targetType,
    targetId,
    reason,
    detail: detail || '',
    userId,
    createdAt: serverTimestamp(),
  });
}

export async function getReportsByTarget(targetType, targetId) {
  const q = query(
    collection(db, REPORTS),
    where('targetType', '==', targetType),
    where('targetId', '==', targetId),
    orderBy('createdAt', 'desc')
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getAllReportsForAdmin() {
  const q = query(collection(db, REPORTS), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
}
