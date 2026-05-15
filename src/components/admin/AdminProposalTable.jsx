// 관리자 후보주제 테이블
import StatusBadge from '../StatusBadge';
import { formatDate, getTimeRemaining } from '../../utils/dateUtils';

export default function AdminProposalTable({ proposals, onAction }) {
  if (!proposals?.length) return <p className="text-slate-400 text-sm py-4">후보 주제가 없습니다.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left">
            <th className="py-3 px-4 font-semibold text-slate-600">제목</th>
            <th className="py-3 px-4 font-semibold text-slate-600">찬성</th>
            <th className="py-3 px-4 font-semibold text-slate-600">신고</th>
            <th className="py-3 px-4 font-semibold text-slate-600">상태</th>
            <th className="py-3 px-4 font-semibold text-slate-600">남은시간</th>
            <th className="py-3 px-4 font-semibold text-slate-600">생성일</th>
            <th className="py-3 px-4 font-semibold text-slate-600">액션</th>
          </tr>
        </thead>
        <tbody>
          {proposals.map(p => {
            const timeInfo = getTimeRemaining(p.expiresAt);
            return (
              <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50">
                <td className="py-3 px-4 font-medium text-slate-800 max-w-[200px] truncate">{p.title}</td>
                <td className="py-3 px-4 text-agree-600 font-semibold">{p.approvalCount || 0}/100</td>
                <td className="py-3 px-4"><span className={p.reportCount > 0 ? 'text-danger-500 font-semibold' : 'text-slate-400'}>{p.reportCount || 0}</span></td>
                <td className="py-3 px-4"><StatusBadge status={p.status} /></td>
                <td className="py-3 px-4 text-xs text-slate-500">{timeInfo.text}</td>
                <td className="py-3 px-4 text-slate-400 text-xs">{formatDate(p.createdAt)}</td>
                <td className="py-3 px-4">
                  <div className="flex gap-1">
                    {p.status === 'pending' && (
                      <>
                        <button onClick={() => onAction('forceApprove', p)} className="px-2 py-1 text-xs bg-success-50 text-success-600 rounded-lg hover:bg-success-100">강제승인</button>
                        <button onClick={() => onAction('forceExpire', p)} className="px-2 py-1 text-xs bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200">강제만료</button>
                        <button onClick={() => onAction('reject', p)} className="px-2 py-1 text-xs bg-danger-50 text-danger-500 rounded-lg hover:bg-danger-100">거절</button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
