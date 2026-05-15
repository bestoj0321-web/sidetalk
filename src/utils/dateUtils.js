// 날짜 관련 유틸리티

/**
 * Firestore Timestamp를 읽기 쉬운 한국어 날짜 문자열로 변환
 * @param {Object|Date|number} timestamp - Firestore Timestamp 또는 Date
 * @returns {string} 포맷된 날짜 문자열
 */
export function formatDate(timestamp) {
  if (!timestamp) return '';
  
  let date;
  if (timestamp.toDate) {
    // Firestore Timestamp
    date = timestamp.toDate();
  } else if (timestamp instanceof Date) {
    date = timestamp;
  } else if (typeof timestamp === 'number') {
    date = new Date(timestamp);
  } else {
    return '';
  }
  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  
  return `${year}.${month}.${day} ${hours}:${minutes}`;
}

/**
 * 상대적 시간 표시 (방금 전, 5분 전, 1시간 전 등)
 * @param {Object|Date|number} timestamp
 * @returns {string}
 */
export function timeAgo(timestamp) {
  if (!timestamp) return '';
  
  let date;
  if (timestamp.toDate) {
    date = timestamp.toDate();
  } else if (timestamp instanceof Date) {
    date = timestamp;
  } else if (typeof timestamp === 'number') {
    date = new Date(timestamp);
  } else {
    return '';
  }
  
  const now = new Date();
  const diff = now - date;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  
  if (seconds < 60) return '방금 전';
  if (minutes < 60) return `${minutes}분 전`;
  if (hours < 24) return `${hours}시간 전`;
  if (days < 7) return `${days}일 전`;
  if (days < 30) return `${Math.floor(days / 7)}주 전`;
  if (days < 365) return `${Math.floor(days / 30)}개월 전`;
  return `${Math.floor(days / 365)}년 전`;
}

/**
 * 남은 시간 계산 (후보 주제 만료까지)
 * @param {Object|Date|number} expiresAt - 만료 시간
 * @returns {{ expired: boolean, text: string, hours: number, minutes: number }}
 */
export function getTimeRemaining(expiresAt) {
  if (!expiresAt) return { expired: true, text: '만료됨', hours: 0, minutes: 0 };
  
  let expireDate;
  if (expiresAt.toDate) {
    expireDate = expiresAt.toDate();
  } else if (expiresAt instanceof Date) {
    expireDate = expiresAt;
  } else if (typeof expiresAt === 'number') {
    expireDate = new Date(expiresAt);
  } else {
    return { expired: true, text: '만료됨', hours: 0, minutes: 0 };
  }
  
  const now = new Date();
  const diff = expireDate - now;
  
  if (diff <= 0) {
    return { expired: true, text: '만료됨', hours: 0, minutes: 0 };
  }
  
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return {
      expired: false,
      text: `${hours}시간 ${minutes}분 남음`,
      hours,
      minutes,
    };
  }
  
  return {
    expired: false,
    text: `${minutes}분 남음`,
    hours: 0,
    minutes,
  };
}

/**
 * 24시간 뒤 시간 계산 (후보 주제 만료 시간)
 * @returns {Date}
 */
export function getExpirationDate() {
  return new Date(Date.now() + 24 * 60 * 60 * 1000);
}
