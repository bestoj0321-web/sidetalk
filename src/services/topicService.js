// 주제 서비스 - Firestore CRUD
import { db } from './firebase';
import {
  collection, doc, getDoc, getDocs, query, where, orderBy,
  limit, startAfter, updateDoc, increment, serverTimestamp,
} from 'firebase/firestore';

const TOPICS = 'topics';

export async function getTopics(options = {}) {
  const { sortBy = 'createdAt', category, lastDoc: lastVisible, pageSize = 12 } = options;

  let q;
  const constraints = [where('status', '==', 'active')];

  if (category && category !== 'all') {
    constraints.push(where('category', '==', category));
  }

  if (sortBy === 'hot') {
    constraints.push(orderBy('hotScore', 'desc'));
  } else if (sortBy === 'popular') {
    constraints.push(orderBy('commentCount', 'desc'));
  } else {
    constraints.push(orderBy('createdAt', 'desc'));
  }

  constraints.push(limit(pageSize));
  if (lastVisible) constraints.push(startAfter(lastVisible));

  q = query(collection(db, TOPICS), ...constraints);
  const snapshot = await getDocs(q);
  const topics = snapshot.docs.map(d => ({ id: d.id, ...d.data(), _doc: d }));
  return { topics, lastDoc: snapshot.docs[snapshot.docs.length - 1] || null };
}

export async function getHotTopics() {
  const q = query(
    collection(db, TOPICS),
    where('status', '==', 'active'),
    where('isHighlighted', '==', true),
    orderBy('hotScore', 'desc'),
    limit(6)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getTopicById(topicId) {
  const docRef = doc(db, TOPICS, topicId);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
}

export async function incrementViewCount(topicId) {
  const docRef = doc(db, TOPICS, topicId);
  await updateDoc(docRef, { viewCount: increment(1) });
}

export async function createTopicFromProposal(proposal) {
  // 이 함수는 Cloud Functions에서 처리됨 (서버에서만 사용)
  console.warn('createTopicFromProposal은 Cloud Functions에서 처리됩니다.');
}
