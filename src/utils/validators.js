// 입력 검증 유틸리티

export function validateCommentLength(text) {
  return text && text.trim().length >= 5;
}

export function validateTopicTitle(text) {
  return text && text.trim().length >= 10;
}

export function validateTopicDescription(text) {
  return text && text.trim().length >= 20;
}

export function checkCommentCooldown(lastTime) {
  if (!lastTime) return true;
  return Date.now() - lastTime >= 30000; // 30초
}

export function checkProposalLimit(count) {
  return count < 3; // 1시간 3개 제한
}

export function checkReportLimit(count) {
  return count < 5; // 1분 5개 제한
}
