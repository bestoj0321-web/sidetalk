// 운영 가이드라인 페이지
export default function Guidelines() {
  return (
    <div className="page-container max-w-3xl">
      <h1 className="text-3xl font-extrabold text-slate-800 mb-8">📋 커뮤니티 운영 가이드라인</h1>
      <div className="card p-6 sm:p-8 prose prose-slate max-w-none">
        <h2 className="text-xl font-bold text-slate-700">1. 익명 토론 원칙</h2>
        <p>SideTalk은 익명 기반 토론 커뮤니티입니다. 모든 사용자는 익명으로 활동하며, 자유롭게 의견을 나눌 수 있습니다.</p>

        <h2 className="text-xl font-bold text-slate-700 mt-6">2. 공감/비판 의견 작성 기준</h2>
        <ul className="list-disc pl-5 space-y-1 text-slate-600">
          <li>주제에 대한 자신의 입장을 명확히 선택해주세요.</li>
          <li>의견은 구체적이고 논리적으로 작성해주세요.</li>
          <li>상대 입장을 존중하며 건설적인 토론을 지향합니다.</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-700 mt-6">3. 금지되는 콘텐츠</h2>
        <ul className="list-disc pl-5 space-y-1 text-slate-600">
          <li>욕설, 비방, 인신공격</li>
          <li>혐오 표현 (성별, 인종, 종교, 장애 등)</li>
          <li>개인정보 (전화번호, 이메일, 주소 등)</li>
          <li>광고, 스팸, 홍보성 내용</li>
          <li>불법적인 내용 또는 범죄 관련 내용</li>
          <li>허위 사실 유포</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-700 mt-6">4. 신고 기준</h2>
        <p>위 금지 콘텐츠에 해당하는 내용을 발견하면 신고 버튼을 통해 신고해주세요.</p>

        <h2 className="text-xl font-bold text-slate-700 mt-6">5. 자동 숨김 기준</h2>
        <ul className="list-disc pl-5 space-y-1 text-slate-600">
          <li>댓글: 신고 5회 이상 시 자동 숨김 처리</li>
          <li>주제/후보 주제: 신고 10회 이상 시 검토 상태로 전환</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-700 mt-6">6. 관리자 검토</h2>
        <p>신고된 콘텐츠는 운영진이 검토하며, 필요 시 숨김/삭제 조치할 수 있습니다.</p>
      </div>
    </div>
  );
}
