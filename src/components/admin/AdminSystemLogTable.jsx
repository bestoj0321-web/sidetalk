// 시스템 로그 테이블
import { formatDate } from '../../utils/dateUtils';

export default function AdminSystemLogTable({ logs }) {
  if (!logs?.length) return <p className="text-slate-400 text-sm py-4">시스템 로그가 없습니다.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left">
            <th className="py-3 px-4 font-semibold text-slate-600">이벤트</th>
            <th className="py-3 px-4 font-semibold text-slate-600">대상</th>
            <th className="py-3 px-4 font-semibold text-slate-600">메시지</th>
            <th className="py-3 px-4 font-semibold text-slate-600">소스</th>
            <th className="py-3 px-4 font-semibold text-slate-600">시간</th>
          </tr>
        </thead>
        <tbody>
          {logs.map(log => (
            <tr key={log.id} className="border-b border-slate-50 hover:bg-slate-50">
              <td className="py-3 px-4 font-medium text-slate-700">{log.eventType}</td>
              <td className="py-3 px-4 text-slate-500 text-xs">{log.targetType} / {log.targetId?.substring(0, 12)}...</td>
              <td className="py-3 px-4 text-slate-600 text-xs max-w-[200px] truncate">{log.message}</td>
              <td className="py-3 px-4 text-slate-400 text-xs">{log.source}</td>
              <td className="py-3 px-4 text-slate-400 text-xs">{formatDate(log.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
