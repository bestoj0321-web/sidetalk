// 후보 주제 서비스
import { db } from './firebase';
import {
  collection, doc, getDoc, getDocs, addDoc, query,
  where, orderBy, limit, serverTimestamp, Timestamp,
} from 'firebase/firestore';
import { getExpirationDate } from '../utils/dateUtils';

const PROPOSALS = 'proposedTopics';

export async function createProposal(data, userId) {
  const now = new Date();
  const expiresAt = getExpirationDate();

  const docRef = await addDoc(collection(db, PROPOSALS), {
    title: data.title,
    description: data.description,
    category: data.category,
    reason: data.reason,
    approvalCount: 0,
    reportCount: 0,
    status: 'pending',
    createdAt: serverTimestamp(),
    expiresAt: Timestamp.fromDate(expiresAt),
    createdBy: userId,
    approvedAt: null,
    expiredAt: null,
    rejectedAt: null,
    moderatedAt: null,
    moderatedBy: null,
  });

  return docRef.id;
}

export async function getPendingProposals() {
  const q = query(
    collection(db, PROPOSALS),
    where('status', '==', 'pending'),
    orderBy('createdAt', 'desc'),
    limit(20)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getProposalById(proposalId) {
  const docRef = doc(db, PROPOSALS, proposalId);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
}

// MVP fallback - 실서비스에서는 Cloud Scheduler가 처리
export async function checkAndUpdateProposals() {
  console.log('실서비스에서는 Cloud Scheduler가 자동으로 처리합니다.');
}
