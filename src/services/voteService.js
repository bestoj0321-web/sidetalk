// 투표 서비스 - transaction + deterministic document ID 사용
import { db } from './firebase';
import { doc, getDoc, setDoc, runTransaction, serverTimestamp } from 'firebase/firestore';

const VOTES = 'votes';

// 투표 문서 ID 생성 (중복 방지용)
function getVoteDocId(targetType, targetId, userId) {
  return `${targetType}_${targetId}_${userId}`;
}

// 이미 투표했는지 확인
export async function hasUserVoted(targetType, targetId, userId) {
  const docId = getVoteDocId(targetType, targetId, userId);
  const docRef = doc(db, VOTES, docId);
  const snapshot = await getDoc(docRef);
  return snapshot.exists();
}

// 주제 공감/비판 투표
export async function voteTopic(topicId, voteType, userId) {
  const docId = getVoteDocId('topic', topicId, userId);
  const voteRef = doc(db, VOTES, docId);

  await runTransaction(db, async (transaction) => {
    const voteDoc = await transaction.get(voteRef);
    if (voteDoc.exists()) {
      throw new Error('DUPLICATE_VOTE');
    }
    transaction.set(voteRef, {
      id: docId,
      targetType: 'topic',
      targetId: topicId,
      voteType, // 'agree' or 'disagree'
      userId,
      createdAt: serverTimestamp(),
    });
    // count 증가는 Cloud Function onVoteCreated에서 처리
  });
}

// 후보 주제 상정 찬성
export async function approveProposalVote(proposalId, userId) {
  const docId = getVoteDocId('proposal', proposalId, userId);
  const voteRef = doc(db, VOTES, docId);

  await runTransaction(db, async (transaction) => {
    const voteDoc = await transaction.get(voteRef);
    if (voteDoc.exists()) {
      throw new Error('DUPLICATE_VOTE');
    }
    transaction.set(voteRef, {
      id: docId,
      targetType: 'proposal',
      targetId: proposalId,
      voteType: 'approval',
      userId,
      createdAt: serverTimestamp(),
    });
  });
}

// 댓글 좋아요
export async function likeComment(commentId, userId) {
  const docId = getVoteDocId('comment', commentId, userId);
  const voteRef = doc(db, VOTES, docId);

  await runTransaction(db, async (transaction) => {
    const voteDoc = await transaction.get(voteRef);
    if (voteDoc.exists()) {
      throw new Error('DUPLICATE_VOTE');
    }
    transaction.set(voteRef, {
      id: docId,
      targetType: 'comment',
      targetId: commentId,
      voteType: 'like',
      userId,
      createdAt: serverTimestamp(),
    });
  });
}
