// 에러 메시지 유틸리티
// Firebase 에러 및 앱 에러를 사용자 친화적 메시지로 변환

const FIREBASE_ERRORS = {
  'unavailable': '네트워크 연결을 확인해주세요.',
  'network-request-failed': '네트워크 연결을 확인해주세요.',
  'auth/user-not-found': '등록되지 않은 이메일입니다.',
  'auth/wrong-password': '비밀번호가 올바르지 않습니다.',
  'auth/invalid-email': '유효하지 않은 이메일 형식입니다.',
  'auth/too-many-requests': '너무 많은 시도가 있었습니다. 잠시 후 다시 시도해주세요.',
  'auth/invalid-credential': '이메일 또는 비밀번호가 올바르지 않습니다.',
  'permission-denied': '권한이 없습니다.',
  'unauthenticated': '로그인이 필요합니다.',
  'not-found': '요청한 데이터를 찾을 수 없습니다.',
  'already-exists': '이미 존재하는 데이터입니다.',
};

const APP_ERRORS = {
  'DUPLICATE_VOTE': '이미 투표하셨습니다.',
  'DUPLICATE_REPORT': '이미 신고한 항목입니다.',
  'REPORT_LIMIT': '신고 횟수 제한에 도달했습니다.',
  'COMMENT_TOO_SHORT': '댓글은 최소 5자 이상 입력해주세요.',
  'COMMENT_COOLDOWN': '30초 후에 다시 작성할 수 있습니다.',
  'COMMENT_DUPLICATE': '같은 내용의 댓글이 이미 있습니다.',
  'PROPOSAL_LIMIT': '1시간 내 주제 제안 횟수(3회)를 초과했습니다.',
  'PROPOSAL_TITLE_SHORT': '주제 제목은 최소 10자 이상 입력해주세요.',
  'PROPOSAL_DESC_SHORT': '주제 설명은 최소 20자 이상 입력해주세요.',
  'AUTH_REQUIRED': '로그인이 필요합니다. 페이지를 새로고침해주세요.',
  'ADMIN_REQUIRED': '관리자 권한이 필요합니다.',
  'USER_BANNED': '활동이 제한된 계정입니다.',
  'CONTENT_BANNED_WORDS': '부적절한 표현이 포함되어 있습니다.',
  'CONTENT_PERSONAL_INFO': '개인정보가 포함되어 있습니다.',
  'FIREBASE_NOT_CONFIGURED': 'Firebase 설정을 확인해주세요.',
};

export function getFriendlyFirebaseError(error) {
  if (!error) return '알 수 없는 오류가 발생했습니다.';
  return FIREBASE_ERRORS[error.code] || error.message || '오류가 발생했습니다.';
}

export function getFriendlyAppError(errorCode) {
  return APP_ERRORS[errorCode] || '오류가 발생했습니다.';
}
