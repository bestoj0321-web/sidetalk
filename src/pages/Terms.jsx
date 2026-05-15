// 이용약관 페이지
export default function Terms() {
  return (
    <div className="page-container max-w-3xl">
      <h1 className="text-3xl font-extrabold text-slate-800 mb-8">📄 서비스 이용약관</h1>
      <div className="card p-6 sm:p-8 prose prose-slate max-w-none">
        <p className="text-sm text-slate-400 mb-4">※ 이 문서는 MVP용 초안이며, 실서비스 시 법률 전문가의 검토가 필요합니다.</p>

        <h2 className="text-xl font-bold text-slate-700">1. 서비스 개요</h2>
        <p>SideTalk은 익명 공감/비판 커뮤니티 서비스입니다. 사용자는 로그인 없이 주제에 대한 투표와 의견을 남길 수 있습니다.</p>

        <h2 className="text-xl font-bold text-slate-700 mt-6">2. 부적절한 콘텐츠 제한</h2>
        <p>운영 가이드라인에 위배되는 콘텐츠는 사전 통보 없이 숨김 또는 삭제될 수 있습니다.</p>

        <h2 className="text-xl font-bold text-slate-700 mt-6">3. 운영자 조치</h2>
        <ul className="list-disc pl-5 space-y-1 text-slate-600">
          <li>반복적인 신고 대상 콘텐츠는 자동 숨김 처리됩니다.</li>
          <li>운영자는 콘텐츠를 검토 후 숨김, 복구, 삭제 조치를 취할 수 있습니다.</li>
          <li>악의적인 이용이 확인된 경우 사용자 활동을 제한할 수 있습니다.</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-700 mt-6">4. 데이터 삭제 요청</h2>
        <p>개인 데이터 삭제를 원하시는 경우, 서비스 관리자에게 문의해주세요.</p>

        <h2 className="text-xl font-bold text-slate-700 mt-6">5. 면책 조항</h2>
        <p>사용자가 작성한 콘텐츠에 대한 법적 책임은 작성자 본인에게 있습니다.</p>
      </div>
    </div>
  );
}
