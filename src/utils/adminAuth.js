// 관리자 인증 유틸리티
export function checkAdminAccess(user) {
  if (!user || user.isAnonymous) return false;
  return true;
}
