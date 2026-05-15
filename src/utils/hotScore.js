// HOT 주제 점수 계산 유틸리티

/**
 * HOT 점수 계산
 * 
 * 계산 공식:
 * hotScore = agreeCount * 1
 *          + disagreeCount * 1
 *          + commentCount * 2
 *          + viewCount * 0.2
 *          - reportCount * 5
 * 
 * @param {Object} topic - 주제 데이터
 * @returns {number} HOT 점수
 */
export function calculateHotScore(topic) {
  if (!topic) return 0;
  
  const {
    agreeCount = 0,
    disagreeCount = 0,
    commentCount = 0,
    viewCount = 0,
    reportCount = 0,
  } = topic;
  
  return (
    agreeCount * 1
    + disagreeCount * 1
    + commentCount * 2
    + viewCount * 0.2
    - reportCount * 5
  );
}

/**
 * HOT 주제 여부 판단
 * 
 * 조건 (하나라도 충족):
 * 1. topic.isHighlighted === true (관리자가 수동 지정)
 * 2. hotScore >= 300
 * 3. 최근 24시간 댓글 수가 50개 이상 (recentCommentCount로 전달)
 * 
 * @param {Object} topic - 주제 데이터
 * @param {number} recentCommentCount - 최근 24시간 댓글 수 (선택)
 * @returns {boolean}
 */
export function isHotTopic(topic, recentCommentCount = 0) {
  if (!topic) return false;
  
  // 관리자가 수동 지정한 경우
  if (topic.isHighlighted) return true;
  
  // HOT 점수 기준
  const score = calculateHotScore(topic);
  if (score >= 300) return true;
  
  // 최근 24시간 댓글 수 기준
  if (recentCommentCount >= 50) return true;
  
  return false;
}
