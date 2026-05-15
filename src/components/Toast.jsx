// Toast 알림 컴포넌트
export default function Toast({ toasts, onRemove }) {
  if (!toasts || toasts.length === 0) return null;

  const colors = {
    success: 'bg-success-500',
    error: 'bg-danger-500',
    warning: 'bg-yellow-500',
    info: 'bg-agree-500',
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`${colors[toast.type] || colors.info} text-white px-5 py-3 rounded-xl shadow-float animate-slide-up flex items-center gap-3 min-w-[280px] max-w-[400px]`}
          onClick={() => onRemove(toast.id)}
        >
          <span className="text-sm font-medium flex-1">{toast.message}</span>
          <button className="text-white/70 hover:text-white text-lg leading-none">&times;</button>
        </div>
      ))}
    </div>
  );
}
