// 관리자 신고 테이블
import { formatDate } from '../../utils/dateUtils';

export default function AdminReportTable({ reports }) {
  if (!reports?.length) return <p className="text-slate-400 text-sm py-4">신고가 없습니다.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left">
            <th className="py-3 px-4 font-semibold text-slate-600">대상 타입</th>
            <th className="py-3 px-4 font-semibold text-slate-600">대상 ID</th>
            <th className="py-3 px-4 font-semibold text-slate-600">사유</th>
            <th className="py-3 px-4 font-semibold text-slate-600">상세</th>
            <th className="py-3 px-4 font-semibold text-slate-600">신고일</th>
          </tr>
        </thead>
        <tbody>
          {reports.map(r => (
            <tr key={r.id} className="border-b border-slate-50 hover:bg-slate-50">
              <td className="py-3 px-4 text-slate-600">{r.targetType}</td>
              <td className="py-3 px-4 text-slate-500 text-xs font-mono">{r.targetId?.substring(0, 12)}...</td>
              <td className="py-3 px-4 text-danger-500 font-medium">{r.reason}</td>
              <td className="py-3 px-4 text-slate-500 max-w-[200px] truncate">{r.detail || '-'}</td>
              <td className="py-3 px-4 text-slate-400 text-xs">{formatDate(r.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
