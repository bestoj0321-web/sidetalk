// 404 페이지
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page-container text-center py-20">
      <span className="text-7xl mb-4 block">🔍</span>
      <h1 className="text-3xl font-extrabold text-slate-800 mb-3">페이지를 찾을 수 없습니다</h1>
      <p className="text-slate-500 mb-8">요청하신 페이지가 존재하지 않거나 이동되었습니다.</p>
      <Link to="/" className="btn-primary">홈으로 돌아가기</Link>
    </div>
  );
}
