// 개인정보처리방침 페이지
export default function Privacy() {
  return (
    <div className="page-container max-w-3xl">
      <h1 className="text-3xl font-extrabold text-slate-800 mb-8">🔒 개인정보처리방침</h1>
      <div className="card p-6 sm:p-8 prose prose-slate max-w-none">
        <p className="text-sm text-slate-400 mb-4">※ 이 문서는 MVP용 초안이며, 실서비스 시 법률 전문가의 검토가 필요합니다.</p>

        <h2 className="text-xl font-bold text-slate-700">1. 익명 사용자 UID</h2>
        <p>본 서비스는 Firebase Anonymous Authentication을 사용하여 익명 UID를 부여합니다. 이 UID는 중복 투표 및 신고 방지 목적으로만 사용됩니다.</p>

        <h2 className="text-xl font-bold text-slate-700 mt-6">2. 수집하는 정보</h2>
        <ul className="list-disc pl-5 space-y-1 text-slate-600">
          <li>익명 UID (Firebase Anonymous Auth 자동 생성)</li>
          <li>작성한 댓글 내용</li>
          <li>투표 기록</li>
          <li>신고 기록</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-700 mt-6">3. 수집하지 않는 정보</h2>
        <ul className="list-disc pl-5 space-y-1 text-slate-600">
          <li>이메일 주소 (일반 사용자)</li>
          <li>이름, 전화번호, 주소</li>
          <li>위치 정보</li>
          <li>기기 식별 정보</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-700 mt-6">4. 데이터 사용 목적</h2>
        <p>수집된 데이터는 서비스 운영(중복 방지, 신고 관리) 목적으로만 사용됩니다.</p>

        <h2 className="text-xl font-bold text-slate-700 mt-6">5. 개인정보 입력 금지</h2>
        <p className="text-danger-500 font-semibold">댓글이나 주제에 전화번호, 이메일, 주민등록번호 등 개인정보를 절대 입력하지 마세요.</p>
      </div>
    </div>
  );
}
