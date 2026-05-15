// 관리자 사용자 테이블 (superAdmin only)
export default function AdminUserTable({ onSetAdmin, onRemoveAdmin }) {
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h3 className="font-bold text-slate-800 mb-4">🔐 관리자 권한 부여</h3>
        <p className="text-sm text-slate-500 mb-4">superAdmin만 사용할 수 있습니다. Cloud Functions를 통해 처리됩니다.</p>
        <form onSubmit={(e) => { e.preventDefault(); const email = e.target.email.value; if (email) onSetAdmin(email); e.target.reset(); }} className="flex gap-3">
          <input name="email" type="email" placeholder="관리자로 지정할 이메일" className="input-field flex-1" required />
          <button type="submit" className="btn-primary text-sm whitespace-nowrap">권한 부여</button>
        </form>
      </div>

      <div className="card p-6">
        <h3 className="font-bold text-slate-800 mb-4">🚫 관리자 권한 회수</h3>
        <form onSubmit={(e) => { e.preventDefault(); const uid = e.target.uid.value; if (uid) onRemoveAdmin(uid); e.target.reset(); }} className="flex gap-3">
          <input name="uid" type="text" placeholder="권한을 회수할 UID" className="input-field flex-1" required />
          <button type="submit" className="btn-danger text-sm whitespace-nowrap">권한 회수</button>
        </form>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-700">
        ⚠️ 관리자 권한은 Firebase Custom Claims로 관리됩니다. 변경 후 대상 사용자는 재로그인이 필요합니다.
      </div>
    </div>
  );
}
