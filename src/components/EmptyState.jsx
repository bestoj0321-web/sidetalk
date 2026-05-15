// 빈 상태 안내 컴포넌트
export default function EmptyState({ icon = '📭', title = '아직 데이터가 없습니다', description = '' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <span className="text-5xl">{icon}</span>
      <h3 className="text-lg font-semibold text-slate-600">{title}</h3>
      {description && <p className="text-sm text-slate-400 text-center max-w-md">{description}</p>}
    </div>
  );
}
