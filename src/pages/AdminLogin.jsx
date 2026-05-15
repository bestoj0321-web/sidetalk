// 관리자 로그인 페이지
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../hooks/useAdminAuth';
import { getFriendlyFirebaseError } from '../utils/errorMessage';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAdminAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      if (err.message === 'NOT_ADMIN') {
        setError('관리자 권한이 없습니다. 접근이 거부되었습니다.');
      } else {
        setError(getFriendlyFirebaseError(err));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="card p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-slate-700 to-slate-900 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg">
            🔐
          </div>
          <h1 className="text-2xl font-extrabold text-slate-800">관리자 로그인</h1>
          <p className="text-sm text-slate-500 mt-1">관리자 계정으로 로그인해주세요.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">이메일</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@example.com" className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">비밀번호</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="input-field" required />
          </div>

          {error && <p className="text-sm text-danger-500 bg-danger-50 p-3 rounded-xl">{error}</p>}

          <button type="submit" disabled={loading} className="w-full py-3 bg-slate-800 text-white rounded-xl font-semibold hover:bg-slate-900 transition-all disabled:opacity-50">
            {loading ? '로그인 중...' : '로그인'}
          </button>
        </form>

        <p className="text-xs text-slate-400 text-center mt-6">
          ⚠️ 관리자 권한은 Firebase Custom Claims로 관리됩니다.
        </p>
      </div>
    </div>
  );
}
