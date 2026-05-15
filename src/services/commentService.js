// 댓글 서비스
import { db } from './firebase';
import {
  collection, addDoc, getDocs, query, where, orderBy, limit,
  startAfter, serverTimestamp,
} from 'firebase/firestore';
import { generateAnonymousName } from '../utils/anonymousUser';

const COMMENTS = 'comments';

export async function createComment(topicId, data, userId) {
  const docRef = await addDoc(collection(db, COMMENTS), {
    topicId,
    side: data.side,
    content: data.content,
    likeCount: 0,
    reportCount: 0,
    status: 'visible',
    hiddenReason: '',
    createdAt: serverTimestamp(),
    createdBy: userId,
    anonymousName: generateAnonymousName(),
    updatedAt: serverTimestamp(),
    moderatedAt: null,
    moderatedBy: null,
  });
  return docRef.id;
}

export async function getCommentsByTopic(topicId, options = {}) {
  const { sortBy = 'createdAt', lastVisible, pageSize = 20 } = options;

  const constraints = [
    where('topicId', '==', topicId),
    where('status', '==', 'visible'),
  ];

  if (sortBy === 'likes') {
    constraints.push(orderBy('likeCount', 'desc'));
  } else {
    constraints.push(orderBy('createdAt', 'desc'));
  }

  constraints.push(limit(pageSize));
  if (lastVisible) constraints.push(startAfter(lastVisible));

  const q = query(collection(db, COMMENTS), ...constraints);
  const snapshot = await getDocs(q);
  return {
    comments: snapshot.docs.map(d => ({ id: d.id, ...d.data(), _doc: d })),
    lastDoc: snapshot.docs[snapshot.docs.length - 1] || null,
  };
}

export async function getCommentsBySide(topicId, side) {
  const q = query(
    collection(db, COMMENTS),
    where('topicId', '==', topicId),
    where('status', '==', 'visible'),
    where('side', '==', side),
    orderBy('createdAt', 'desc'),
    limit(50)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
}
