// Admin Logs helper - 별도 모듈로 분리
// 실제 로깅은 utils.js의 logAdminAction을 사용
// 이 파일은 추가 로깅 유틸리티가 필요할 때 확장용
const { logAdminAction } = require("./utils");

module.exports = { logAdminAction };
