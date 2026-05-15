// 콘텐츠 모더레이션 유틸리티
// 금칙어 필터, 개인정보 감지, 스팸 패턴 감지

// 금칙어 목록 (실서비스에서는 Firestore에서 관리하는 것을 권장)
const BANNED_WORDS = [
  // 욕설/비방 (기본 예시 - 실서비스 시 확장 필요)
  '시발', '씨발', 'ㅅㅂ', 'ㅆㅂ', '병신', 'ㅂㅅ', '지랄', 'ㅈㄹ',
  '개새끼', '미친놈', '미친년', '꺼져', '닥쳐', '죽어',
  // 혐오 표현
  '한남', '한녀', '틀딱', '급식충',
];

// 개인정보 감지 패턴
const PERSONAL_INFO_PATTERNS = [
  { name: '이메일', pattern: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g },
  { name: '전화번호', pattern: /01[0-9]-?\d{3,4}-?\d{4}/g },
  { name: '전화번호', pattern: /\d{2,3}-\d{3,4}-\d{4}/g },
  { name: '주민등록번호', pattern: /\d{6}-?[1-4]\d{6}/g },
  { name: '카드번호', pattern: /\d{4}-?\d{4}-?\d{4}-?\d{4}/g },
  { name: '카카오톡ID', pattern: /카[카톡].*[iI][dD]\s*[:：]?\s*\S+/g },
  { name: '오픈채팅링크', pattern: /open\.kakao\.com\/\S+/g },
];

// 스팸 패턴
const SPAM_PATTERNS = [
  /(.)\1{4,}/g,                    // 같은 문자 5회 이상 반복 (ㅋㅋㅋㅋㅋ은 허용, ㅋㅋㅋㅋㅋㅋ 이상은 스팸)
  /(https?:\/\/\S+\s*){3,}/g,     // URL 3개 이상
  /무료\s*상담|무료\s*체험/g,        // 광고성 문구
  /카톡\s*추가|텔레그램\s*추가/g,    // 메신저 유도
  /돈\s*벌기|수익\s*보장|투자\s*수익/g, // 금융 스팸
];

/**
 * 금칙어 포함 여부 확인
 * @param {string} text - 검사할 텍스트
 * @returns {{ hasBanned: boolean, words: string[] }}
 */
export function containsBannedWords(text) {
  if (!text) return { hasBanned: false, words: [] };
  
  const lowerText = text.toLowerCase();
  const foundWords = BANNED_WORDS.filter(word => 
    lowerText.includes(word.toLowerCase())
  );
  
  return {
    hasBanned: foundWords.length > 0,
    words: foundWords,
  };
}

/**
 * 개인정보 감지
 * @param {string} text - 검사할 텍스트
 * @returns {{ hasPersonalInfo: boolean, types: string[] }}
 */
export function detectPersonalInfo(text) {
  if (!text) return { hasPersonalInfo: false, types: [] };
  
  const foundTypes = [];
  for (const { name, pattern } of PERSONAL_INFO_PATTERNS) {
    // 패턴의 lastIndex 초기화
    pattern.lastIndex = 0;
    if (pattern.test(text)) {
      if (!foundTypes.includes(name)) {
        foundTypes.push(name);
      }
    }
  }
  
  return {
    hasPersonalInfo: foundTypes.length > 0,
    types: foundTypes,
  };
}

/**
 * 스팸 패턴 감지
 * @param {string} text - 검사할 텍스트
 * @returns {{ isSpam: boolean, reason: string }}
 */
export function detectSpamPattern(text) {
  if (!text) return { isSpam: false, reason: '' };
  
  for (const pattern of SPAM_PATTERNS) {
    pattern.lastIndex = 0;
    if (pattern.test(text)) {
      return {
        isSpam: true,
        reason: '스팸성 문구로 판단되어 등록할 수 없습니다.',
      };
    }
  }
  
  return { isSpam: false, reason: '' };
}

/**
 * 개인정보 마스킹
 * @param {string} text - 마스킹할 텍스트
 * @returns {string} 마스킹된 텍스트
 */
export function maskPersonalInfo(text) {
  if (!text) return text;
  
  let masked = text;
  for (const { pattern } of PERSONAL_INFO_PATTERNS) {
    pattern.lastIndex = 0;
    masked = masked.replace(pattern, '***');
  }
  
  return masked;
}

/**
 * 사용자 입력 종합 검증
 * @param {string} text - 검증할 텍스트
 * @returns {{ isValid: boolean, reasons: string[], maskedText: string }}
 */
export function validateUserContent(text) {
  const reasons = [];
  
  // 1. 금칙어 체크
  const bannedResult = containsBannedWords(text);
  if (bannedResult.hasBanned) {
    reasons.push('부적절한 표현이 포함되어 있습니다.');
  }
  
  // 2. 개인정보 체크
  const personalResult = detectPersonalInfo(text);
  if (personalResult.hasPersonalInfo) {
    reasons.push(
      `개인정보로 보이는 내용이 포함되어 있습니다. ${personalResult.types.join(', ')} 등은 입력하지 말아주세요.`
    );
  }
  
  // 3. 스팸 체크
  const spamResult = detectSpamPattern(text);
  if (spamResult.isSpam) {
    reasons.push(spamResult.reason);
  }
  
  // 마스킹된 텍스트
  const maskedText = maskPersonalInfo(text);
  
  return {
    isValid: reasons.length === 0,
    reasons,
    maskedText,
  };
}
