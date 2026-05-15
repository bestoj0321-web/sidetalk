// 상태 배지 컴포넌트
const BADGE_STYLES = {
  active: 'bg-emerald-100 text-emerald-700',
  hidden: 'bg-slate-100 text-slate-500',
  closed: 'bg-yellow-100 text-yellow-700',
  deleted: 'bg-red-100 text-red-600',
  pending: 'bg-blue-100 text-blue-600',
  approved: 'bg-emerald-100 text-emerald-700',
  expired: 'bg-slate-100 text-slate-500',
  rejected: 'bg-red-100 text-red-600',
  reviewRequired: 'bg-orange-100 text-orange-600',
  visible: 'bg-emerald-100 text-emerald-700',
};

const BADGE_LABELS = {
  active: '활성',
  hidden: '숨김',
  closed: '마감',
  deleted: '삭제됨',
  pending: '심사중',
  approved: '승인됨',
  expired: '만료됨',
  rejected: '거절됨',
  reviewRequired: '검토필요',
  visible: '표시중',
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${BADGE_STYLES[status] || 'bg-slate-100 text-slate-500'}`}>
      {BADGE_LABELS[status] || status}
    </span>
  );
}
