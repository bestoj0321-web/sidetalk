// 헤더 컴포넌트
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
  const [search, setSearch] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/?search=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <header className="bg-white/80 backdrop-blur-lg border-b border-slate-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* 로고 */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-agree-500 to-hot-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:shadow-lg transition-shadow">
              S
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-agree-600 to-hot-600 bg-clip-text text-transparent">
              SideTalk
            </span>
          </Link>

          {/* 검색 (데스크톱) */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="주제를 검색해보세요..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-agree-500/30 focus:border-agree-500 transition-all"
              />
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </form>

          {/* 네비게이션 (데스크톱) */}
          <nav className="hidden md:flex items-center gap-2">
            <Link to="/proposals" className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-agree-600 hover:bg-agree-50 rounded-lg transition-all">
              후보 주제
            </Link>
            <Link to="/proposals/create" className="btn-primary text-sm !px-4 !py-2">
              + 주제 제안
            </Link>
          </nav>

          {/* 모바일 메뉴 버튼 */}
          <button
            className="md:hidden p-2 text-slate-600 hover:text-slate-900"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenu ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* 모바일 메뉴 */}
        {mobileMenu && (
          <div className="md:hidden py-4 border-t border-slate-100 animate-fade-in">
            <form onSubmit={handleSearch} className="mb-3">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="주제를 검색해보세요..."
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
              />
            </form>
            <div className="flex flex-col gap-1">
              <Link to="/proposals" className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg" onClick={() => setMobileMenu(false)}>
                후보 주제
              </Link>
              <Link to="/proposals/create" className="px-4 py-2.5 text-sm font-medium text-agree-600 hover:bg-agree-50 rounded-lg" onClick={() => setMobileMenu(false)}>
                + 주제 제안
              </Link>
              <Link to="/guidelines" className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg" onClick={() => setMobileMenu(false)}>
                운영 정책
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
