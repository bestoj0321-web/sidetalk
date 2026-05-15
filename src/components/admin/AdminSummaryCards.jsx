// 관리자 Summary Cards 컴포넌트
export default function AdminSummaryCards({ summary }) {
  const cards = [
    { label: '활성 주제', value: summary.activeTopics || 0, icon: '📋', color: 'bg-agree-50 text-agree-700' },
    { label: 'HOT 주제', value: summary.hotTopics || 0, icon: '🔥', color: 'bg-hot-50 text-hot-700' },
    { label: '심사중 후보', value: summary.pendingProposals || 0, icon: '⏳', color: 'bg-blue-50 text-blue-700' },
    { label: '승인된 후보', value: summary.approvedProposals || 0, icon: '✅', color: 'bg-emerald-50 text-emerald-700' },
    { label: '만료된 후보', value: summary.expiredProposals || 0, icon: '⌛', color: 'bg-slate-50 text-slate-500' },
    { label: '전체 댓글', value: summary.totalComments || 0, icon: '💬', color: 'bg-indigo-50 text-indigo-700' },
    { label: '숨김 댓글', value: summary.hiddenComments || 0, icon: '🙈', color: 'bg-yellow-50 text-yellow-700' },
    { label: '전체 신고', value: summary.totalReports || 0, icon: '🚨', color: 'bg-red-50 text-red-700' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {cards.map(card => (
        <div key={card.label} className={`${card.color} rounded-2xl p-4 transition-all hover:shadow-md`}>
          <div className="text-2xl mb-1">{card.icon}</div>
          <div className="text-2xl font-extrabold">{card.value}</div>
          <div className="text-xs font-medium opacity-80">{card.label}</div>
        </div>
      ))}
    </div>
  );
}
