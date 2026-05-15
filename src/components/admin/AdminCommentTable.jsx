// 관리자 댓글 테이블
import StatusBadge from '../StatusBadge';
import { formatDate } from '../../utils/dateUtils';

export default function AdminCommentTable({ comments, onAction }) {
  if (!comments?.length) return <p className="text-slate-400 text-sm py-4">댓글이 없습니다.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left">
            <th className="py-3 px-4 font-semibold text-slate-600">내용</th>
            <th className="py-3 px-4 font-semibold text-slate-600">입장</th>
            <th className="py-3 px-4 font-semibold text-slate-600">좋아요</th>
            <th className="py-3 px-4 font-semibold text-slate-600">신고</th>
            <th className="py-3 px-4 font-semibold text-slate-600">상태</th>
            <th className="py-3 px-4 font-semibold text-slate-600">작성일</th>
            <th className="py-3 px-4 font-semibold text-slate-600">액션</th>
          </tr>
        </thead>
        <tbody>
          {comments.map(c => (
            <tr key={c.id} className={`border-b border-slate-50 hover:bg-slate-50 ${c.reportCount >= 5 ? 'bg-red-50/50' : ''}`}>
              <td className="py-3 px-4 text-slate-700 max-w-[300px] truncate">{c.content}</td>
              <td className="py-3 px-4">
                <span className={`text-xs font-semibold ${c.side === 'agree' ? 'text-agree-600' : 'text-disagree-600'}`}>
                  {c.side === 'agree' ? '공감' : '비판'}
                </span>
              </td>
              <td className="py-3 px-4 text-slate-600">{c.likeCount || 0}</td>
              <td className="py-3 px-4"><span className={c.reportCount > 0 ? 'text-danger-500 font-semibold' : 'text-slate-400'}>{c.reportCount || 0}</span></td>
              <td className="py-3 px-4"><StatusBadge status={c.status} /></td>
              <td className="py-3 px-4 text-slate-400 text-xs">{formatDate(c.createdAt)}</td>
              <td className="py-3 px-4">
                <div className="flex gap-1">
                  {c.status === 'visible' ? (
                    <button onClick={() => onAction('hide', c)} className="px-2 py-1 text-xs bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200">숨김</button>
                  ) : c.status === 'hidden' ? (
                    <button onClick={() => onAction('restore', c)} className="px-2 py-1 text-xs bg-success-50 text-success-600 rounded-lg hover:bg-success-100">복구</button>
                  ) : null}
                  <button onClick={() => onAction('delete', c)} className="px-2 py-1 text-xs bg-danger-50 text-danger-500 rounded-lg hover:bg-danger-100">삭제</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
