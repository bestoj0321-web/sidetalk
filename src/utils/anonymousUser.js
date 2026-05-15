// 익명 사용자 유틸리티
// 익명 닉네임 생성 및 localStorage fallback 관리

// 닉네임에 사용할 동물 이름 목록
const ANIMALS = [
  '고래', '사자', '토끼', '펭귄', '호랑이', '코끼리', '판다', '여우',
  '늑대', '독수리', '돌고래', '부엉이', '하마', '기린', '수달', '참새',
  '거북이', '나비', '강아지', '고양이', '다람쥐', '앵무새', '물개', '코알라',
  '오리', '백조', '사슴', '곰', '두루미', '제비',
];

/**
 * 랜덤 익명 닉네임 생성
 * 예: 익명고래123, 익명사자492
 */
export function generateAnonymousName() {
  const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  const number = String(Math.floor(Math.random() * 900) + 100); // 100~999
  return `익명${animal}${number}`;
}

/**
 * localStorage에서 fallback UID 가져오기
 * Firebase Auth가 준비되기 전 임시로 사용
 */
export function getLocalUserId() {
  let uid = localStorage.getItem('sidetalk_anonymous_uid');
  if (!uid) {
    uid = 'local_' + Date.now() + '_' + Math.random().toString(36).substring(2, 9);
    localStorage.setItem('sidetalk_anonymous_uid', uid);
  }
  return uid;
}

/**
 * localStorage에 Firebase UID 저장
 */
export function saveUserId(uid) {
  localStorage.setItem('sidetalk_anonymous_uid', uid);
}

/**
 * 사용자의 마지막 댓글 작성 시간 가져오기 (쿨다운용)
 */
export function getLastCommentTime() {
  const time = localStorage.getItem('sidetalk_last_comment');
  return time ? parseInt(time, 10) : 0;
}

/**
 * 마지막 댓글 작성 시간 저장
 */
export function setLastCommentTime() {
  localStorage.setItem('sidetalk_last_comment', Date.now().toString());
}

/**
 * 주제 제안 횟수 관리 (1시간 3개 제한)
 */
export function getProposalCount() {
  const data = localStorage.getItem('sidetalk_proposal_count');
  if (!data) return { count: 0, resetAt: 0 };
  const parsed = JSON.parse(data);
  // 1시간이 지났으면 리셋
  if (Date.now() > parsed.resetAt) {
    return { count: 0, resetAt: 0 };
  }
  return parsed;
}

export function incrementProposalCount() {
  const current = getProposalCount();
  const data = {
    count: current.count + 1,
    resetAt: current.resetAt || Date.now() + 60 * 60 * 1000, // 1시간
  };
  localStorage.setItem('sidetalk_proposal_count', JSON.stringify(data));
  return data;
}

/**
 * 신고 횟수 관리 (1분 5개 제한)
 */
export function getReportCount() {
  const data = localStorage.getItem('sidetalk_report_count');
  if (!data) return { count: 0, resetAt: 0 };
  const parsed = JSON.parse(data);
  if (Date.now() > parsed.resetAt) {
    return { count: 0, resetAt: 0 };
  }
  return parsed;
}

export function incrementReportCount() {
  const current = getReportCount();
  const data = {
    count: current.count + 1,
    resetAt: current.resetAt || Date.now() + 60 * 1000, // 1분
  };
  localStorage.setItem('sidetalk_report_count', JSON.stringify(data));
  return data;
}
