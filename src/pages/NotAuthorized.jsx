// 접근 권한 없음 페이지
import { Link } from 'react-router-dom';

export default function NotAuthorized() {
  return (
    <div className="page-container text-center py-20">
      <span className="text-7xl mb-4 block">🚫</span>
      <h1 className="text-3xl font-extrabold text-slate-800 mb-3">접근 권한이 없습니다</h1>
      <p className="text-slate-500 mb-8">이 페이지에 접근할 수 있는 권한이 없습니다.</p>
      <Link to="/" className="btn-primary">홈으로 돌아가기</Link>
    </div>
  );
}
