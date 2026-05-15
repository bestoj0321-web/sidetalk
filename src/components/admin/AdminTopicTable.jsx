// 관리자 주제 테이블
import StatusBadge from '../StatusBadge';
import { formatDate } from '../../utils/dateUtils';

export default function AdminTopicTable({ topics, onAction }) {
  if (!topics?.length) return <p className="text-slate-400 text-sm py-4">주제가 없습니다.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left">
            <th className="py-3 px-4 font-semibold text-slate-600">제목</th>
            <th className="py-3 px-4 font-semibold text-slate-600">카테고리</th>
            <th className="py-3 px-4 font-semibold text-slate-600">공감/비판</th>
            <th className="py-3 px-4 font-semibold text-slate-600">댓글</th>
            <th className="py-3 px-4 font-semibold text-slate-600">신고</th>
            <th className="py-3 px-4 font-semibold text-slate-600">HOT</th>
            <th className="py-3 px-4 font-semibold text-slate-600">상태</th>
            <th className="py-3 px-4 font-semibold text-slate-600">생성일</th>
            <th className="py-3 px-4 font-semibold text-slate-600">액션</th>
          </tr>
        </thead>
        <tbody>
          {topics.map(topic => (
            <tr key={topic.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
              <td className="py-3 px-4 font-medium text-slate-800 max-w-[200px] truncate">{topic.title}</td>
              <td className="py-3 px-4 text-slate-500">{topic.category}</td>
              <td className="py-3 px-4">
                <span className="text-agree-600">{topic.agreeCount || 0}</span>
                <span className="text-slate-300 mx-1">/</span>
                <span className="text-disagree-600">{topic.disagreeCount || 0}</span>
              </td>
              <td className="py-3 px-4 text-slate-600">{topic.commentCount || 0}</td>
              <td className="py-3 px-4">
                <span className={topic.reportCount > 0 ? 'text-danger-500 font-semibold' : 'text-slate-400'}>{topic.reportCount || 0}</span>
              </td>
              <td className="py-3 px-4">{topic.isHighlighted ? '🔥' : '-'}</td>
              <td className="py-3 px-4"><StatusBadge status={topic.status} /></td>
              <td className="py-3 px-4 text-slate-400 text-xs">{formatDate(topic.createdAt)}</td>
              <td className="py-3 px-4">
                <div className="flex gap-1">
                  <button onClick={() => onAction('toggleHighlight', topic)} className="px-2 py-1 text-xs bg-hot-50 text-hot-600 rounded-lg hover:bg-hot-100 transition-colors">
                    {topic.isHighlighted ? 'HOT해제' : 'HOT지정'}
                  </button>
                  {topic.status === 'active' ? (
                    <button onClick={() => onAction('hide', topic)} className="px-2 py-1 text-xs bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200">숨김</button>
                  ) : topic.status === 'hidden' ? (
                    <button onClick={() => onAction('restore', topic)} className="px-2 py-1 text-xs bg-success-50 text-success-600 rounded-lg hover:bg-success-100">복구</button>
                  ) : null}
                  <button onClick={() => onAction('delete', topic)} className="px-2 py-1 text-xs bg-danger-50 text-danger-500 rounded-lg hover:bg-danger-100">삭제</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
