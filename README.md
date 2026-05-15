# 🗣️ SideTalk - 익명 공감/비판 커뮤니티

> 특정 주제에 대해 익명으로 **공감**과 **비판**을 나누는 커뮤니티 웹앱

## 📋 목차

1. [프로젝트 소개](#프로젝트-소개)
2. [주요 기능](#주요-기능)
3. [기술 스택](#기술-스택)
4. [폴더 구조](#폴더-구조)
5. [시작하기](#시작하기)
6. [Firebase 설정](#firebase-설정)
7. [로컬 실행](#로컬-실행)
8. [배포](#배포)
9. [관리자 설정](#관리자-설정)
10. [Cloud Functions](#cloud-functions)
11. [보안](#보안)
12. [실서비스 전 체크리스트](#실서비스-전-체크리스트)
13. [FAQ](#faq)

---

## 프로젝트 소개

SideTalk은 특정 주제에 대해 사람들이 **익명으로** 공감과 비판 두 입장으로 나뉘어 의견을 공유하는 커뮤니티입니다.

### 핵심 아이디어

1. 웹페이지에 접속하면 여러 토론 주제가 **카드 형태**로 표시됩니다
2. 관심이 많은 주제는 **🔥 HOT** 배지로 강조됩니다
3. 사용자가 직접 새로운 주제를 **제안**할 수 있습니다
4. 제안된 주제는 24시간 내 **100명의 찬성**을 받아야 메인으로 승격됩니다
5. 익명으로 투표와 댓글을 작성할 수 있습니다
6. 관리자는 신고된 콘텐츠를 관리할 수 있습니다

> ⚠️ 운영 정책 페이지(`/guidelines`, `/privacy`, `/terms`)는 **MVP용 초안**이며, 실서비스 시 법률 전문가의 검토가 필요합니다.

---

## 주요 기능

### 일반 사용자
- ✅ Firebase Anonymous Auth 자동 로그인
- ✅ 주제 카드 목록 (검색, 카테고리 필터, 정렬)
- ✅ HOT 주제 섹션
- ✅ 주제 상세 페이지 (공감/비판 투표, 비율 차트)
- ✅ 익명 댓글 작성 (입장 선택)
- ✅ 댓글 좋아요 / 신고
- ✅ 새로운 주제 제안 / 후보 주제 상정 찬성

### 관리자
- ✅ Firebase Email/Password 로그인 + Custom Claims
- ✅ 관리자 대시보드 (Summary Cards)
- ✅ 주제/댓글/후보 주제 관리 + 신고 내역 조회
- ✅ 관리자/시스템 로그 + 관리자 권한 부여/회수 (superAdmin)

### 보안/자동화
- ✅ Firestore Security Rules
- ✅ Cloud Functions v2 (count 자동 증가, 자동 숨김)
- ✅ Cloud Scheduler (후보 주제 자동 승인/만료)
- ✅ 금칙어/개인정보/스팸 필터
- ✅ 중복 투표/신고 방지 (transaction + deterministic ID)

---

## 기술 스택

| 영역 | 기술 |
|------|------|
| Frontend | React 19 + Vite |
| Styling | Tailwind CSS 3 |
| Routing | React Router |
| Chart | Recharts |
| Backend/DB | Firebase Firestore |
| Auth | Firebase Anonymous + Email/Password |
| Admin 권한 | Firebase Custom Claims |
| Server Logic | Firebase Cloud Functions v2 |
| Scheduler | Firebase Cloud Scheduler |
| 배포 | GitHub Pages / Firebase Hosting |

---

## 폴더 구조

```
sidetalk/
├── src/
│   ├── components/          # UI 컴포넌트
│   │   ├── admin/           # 관리자 전용 컴포넌트
│   │   ├── Header.jsx       # 헤더
│   │   ├── TopicCard.jsx    # 주제 카드
│   │   └── ...
│   ├── pages/               # 페이지 컴포넌트
│   ├── hooks/               # React Hooks
│   ├── services/            # Firebase CRUD 서비스
│   ├── utils/               # 유틸리티
│   ├── App.jsx              # 메인 앱
│   ├── main.jsx             # 엔트리
│   └── index.css            # 스타일
├── functions/               # Cloud Functions
│   └── src/
├── scripts/                 # 관리 스크립트
├── docs/                    # 문서
├── firebase.json            # Firebase 설정
├── firestore.rules          # 보안 규칙
├── firestore.indexes.json   # 인덱스
└── .env.example             # 환경변수 예시
```

---

## 시작하기

### 사전 준비

1. **Node.js** 18 이상 설치: https://nodejs.org/
2. **Firebase CLI** 설치:
   ```bash
   npm install -g firebase-tools
   ```
3. Firebase CLI 로그인:
   ```bash
   firebase login
   ```

### 의존성 설치

```bash
cd sidetalk
npm install

# Cloud Functions 의존성
cd functions && npm install && cd ..
```

---

## Firebase 설정

### 1단계: Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/) 접속
2. **프로젝트 추가** 클릭 → 프로젝트 이름 입력 → 생성

### 2단계: 웹 앱 추가

1. 프로젝트 설정 > 일반 > 내 앱 > **웹 앱 추가** (</> 아이콘)
2. 앱 이름 입력 후 등록
3. `firebaseConfig` 값을 복사

### 3단계: .env 파일 생성

```bash
cp .env.example .env
```

`.env` 파일에 Firebase 설정값 입력:
```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 4단계: Firestore 설정

1. Firebase Console > **Firestore Database** > 데이터베이스 만들기
2. 위치: `asia-northeast3` (서울) 권장
3. **프로덕션 모드**로 시작

### 5단계: Auth 설정

1. Firebase Console > **Authentication** > Sign-in method
2. **익명** → 사용 설정 ON
3. **이메일/비밀번호** → 사용 설정 ON
4. **Users** 탭 > 관리자 계정 추가 (이메일/비밀번호)

### 6단계: Firebase 연결 및 배포

```bash
firebase use --add          # 프로젝트 선택
firebase deploy --only firestore:rules
firebase deploy --only firestore:indexes
```

---

## 로컬 실행

```bash
npm run dev
```
브라우저에서 `http://localhost:5173/sidetalk/` 접속

---

## 배포

### GitHub Pages
```bash
# vite.config.js에서 base를 repository 이름에 맞게 수정
# base: '/your-repo-name/'
npm run deploy
```

### Firebase Hosting
```bash
npm run build
firebase deploy --only hosting
```

### Cloud Functions
```bash
firebase deploy --only functions
```

### 전체 배포
```bash
npm run build && firebase deploy
```

---

## 관리자 설정

### 최초 superAdmin 설정

1. Firebase Console > 프로젝트 설정 > 서비스 계정 > **새 비공개 키 생성**
2. 파일을 `serviceAccountKey.json`으로 프로젝트 루트에 저장
3. `scripts/setInitialSuperAdmin.js`에서 `ADMIN_EMAIL` 수정
4. 실행:
   ```bash
   cd scripts && npm install firebase-admin && node setInitialSuperAdmin.js
   ```

> ⚠️ **serviceAccountKey.json은 절대 GitHub에 업로드하지 마세요!**

### 관리자 로그인
- `/admin/login`에서 이메일/비밀번호로 로그인
- Custom Claims `admin: true` 확인 후 대시보드 접근

---

## Cloud Functions

| 함수 | 트리거 | 기능 |
|------|--------|------|
| `onVoteCreated` | votes 생성 | count 자동 증가 |
| `onCommentCreated` | comments 생성 | commentCount 증가 |
| `onReportCreated` | reports 생성 | reportCount 증가 + 자동 숨김 |
| `onUserCreate` | Auth 생성 | userProfile 생성 |
| `scheduledCheckProposals` | 10분마다 | 후보 주제 자동 승인/만료 |

### 자동 처리 기준
- 댓글 신고 **5회** 이상 → 자동 숨김
- 주제/후보 신고 **10회** 이상 → 검토 필요 상태
- 후보 주제 24시간 내 **100명** 찬성 → 메인 주제 승격
- 24시간 경과 + 100명 미만 → 만료

---

## 보안

### ⚠️ 중요 보안 사항

1. Custom Claims는 **Cloud Functions/Admin SDK에서만** 설정
2. 프론트엔드의 관리자 UI 숨김은 **보안이 아닌 UX**
3. 실제 보안은 **Firestore Rules + Cloud Functions**에서 검증
4. 서비스 계정 키는 **절대 GitHub에 업로드 금지**
5. `VITE_` 환경변수는 프론트엔드에 **노출** → 비밀값 저장 금지
6. count 필드는 클라이언트가 **직접 수정 불가** → Cloud Functions에서 처리
7. 중복 방지는 **deterministic document ID + transaction**
8. 관리자 작업은 **Callable Functions에서 admin claim 검증**

---

## 실서비스 전 체크리스트

- [ ] Firebase Auth Anonymous/Email 활성화
- [ ] Firestore Rules/Indexes 배포
- [ ] Cloud Functions 배포 + Scheduler 확인
- [ ] 최초 superAdmin 설정 + 관리자 테스트
- [ ] 중복 투표/신고 방지 테스트
- [ ] 신고 자동 숨김 테스트
- [ ] 후보 주제 100명 승인/24시간 만료 테스트
- [ ] 개인정보/금칙어 필터 테스트
- [ ] 모바일 반응형 테스트
- [ ] 배포 테스트 (GitHub Pages / Firebase)

---

## FAQ

**Firebase 설정값은 어디서?** → Firebase Console > 프로젝트 설정 > 일반 > 내 앱

**테스트 데이터 넣기:** `cd scripts && node seedFirestore.js`

**테스트 데이터 삭제:** `cd scripts && node clearTestData.js`

**GitHub Pages 새로고침 시 404:** `dist/index.html`을 `dist/404.html`로 복사

**Firestore 백업:** Firebase Console > Firestore > 내보내기/가져오기

---

## 라이선스

MIT License
