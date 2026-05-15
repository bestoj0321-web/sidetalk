// 신고 모달 컴포넌트
import { useState } from 'react';

const REPORT_REASONS = [
  '욕설/비방',
  '혐오 표현',
  '개인정보 노출',
  '광고/스팸',
  '주제와 무관한 내용',
  '기타',
];

export default function ReportModal({ isOpen, onClose, onSubmit, targetType }) {
  const [reason, setReason] = useState('');
  const [detail, setDetail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    if (!reason) return;
    setSubmitting(true);
    try {
      await onSubmit(reason, detail);
      setReason('');
      setDetail('');
      onClose();
    } catch (err) {
      // 에러는 부모에서 처리
    } finally {
      setSubmitting(false);
    }
  };

  const typeLabel = targetType === 'comment' ? '댓글' : targetType === 'topic' ? '주제' : '후보 주제';

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-float w-full max-w-md p-6 animate-slide-up" onClick={e => e.stopPropagation()}>
        <h3 className="text-lg font-bold text-slate-800 mb-1">🚨 {typeLabel} 신고</h3>
        <p className="text-sm text-slate-500 mb-5">부적절한 내용을 신고해주세요. 운영진이 검토합니다.</p>

        {/* 신고 사유 선택 */}
        <div className="space-y-2 mb-4">
          {REPORT_REASONS.map(r => (
            <label key={r} className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${reason === r ? 'bg-danger-50 border-danger-500 border' : 'bg-slate-50 border border-transparent hover:bg-slate-100'}`}>
              <input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} className="text-danger-500 focus:ring-danger-500" />
              <span className="text-sm font-medium text-slate-700">{r}</span>
            </label>
          ))}
        </div>

        {/* 상세 설명 */}
        <textarea
          value={detail}
          onChange={e => setDetail(e.target.value)}
          placeholder="추가 설명을 입력해주세요 (선택)"
          className="input-field mb-5 h-20 resize-none"
        />

        {/* 버튼 */}
        <div className="flex gap-3">
          <button onClick={onClose} className="btn-outline flex-1">취소</button>
          <button onClick={handleSubmit} disabled={!reason || submitting} className="btn-danger flex-1">
            {submitting ? '신고 중...' : '신고하기'}
          </button>
        </div>
      </div>
    </div>
  );
}
