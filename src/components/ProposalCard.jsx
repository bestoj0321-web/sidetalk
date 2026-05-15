// 후보 주제 카드 컴포넌트
import { getTimeRemaining } from '../utils/dateUtils';
import StatusBadge from './StatusBadge';
import { CATEGORIES } from './CategoryFilter';

export default function ProposalCard({ proposal, onApprove, approving, userId }) {
  const timeInfo = getTimeRemaining(proposal.expiresAt);
  const progress = Math.min((proposal.approvalCount || 0) / 100 * 100, 100);
  const categoryInfo = CATEGORIES.find(c => c.value === proposal.category) || { emoji: '📌', label: proposal.category };

  return (
    <div className="card p-5">
      {/* 상단 */}
      <div className="flex items-center justify-between mb-3">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-50 rounded-lg text-xs font-medium text-slate-500">
          {categoryInfo.emoji} {categoryInfo.label}
        </span>
        <StatusBadge status={proposal.status} />
      </div>

      {/* 제목 & 설명 */}
      <h3 className="text-base font-bold text-slate-800 mb-2">{proposal.title}</h3>
      <p className="text-sm text-slate-500 mb-2 line-clamp-2">{proposal.description}</p>
      {proposal.reason && (
        <p className="text-xs text-slate-400 mb-4 italic">💡 제안 이유: {proposal.reason}</p>
      )}

      {/* 진행률 */}
      <div className="mb-3">
        <div className="flex justify-between text-xs font-medium mb-1.5">
          <span className="text-agree-600">상정 찬성 {proposal.approvalCount || 0}/100</span>
          <span className={timeInfo.expired ? 'text-slate-400' : 'text-hot-600'}>{timeInfo.text}</span>
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-agree-400 to-success-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 찬성 버튼 */}
      {proposal.status === 'pending' && !timeInfo.expired && (
        <button
          onClick={() => onApprove(proposal.id)}
          disabled={approving}
          className="btn-agree w-full text-sm"
        >
          {approving ? '처리 중...' : '✋ 상정 찬성하기'}
        </button>
      )}
    </div>
  );
}
