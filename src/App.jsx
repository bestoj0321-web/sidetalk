// App.jsx - 메인 앱 컴포넌트
import { createContext, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAnonymousAuth } from './hooks/useAnonymousAuth';
import { useToast } from './hooks/useToast';
import Header from './components/Header';
import Toast from './components/Toast';
import LoadingSpinner from './components/LoadingSpinner';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const TopicDetail = lazy(() => import('./pages/TopicDetail'));
const Proposals = lazy(() => import('./pages/Proposals'));
const CreateProposal = lazy(() => import('./pages/CreateProposal'));
const Guidelines = lazy(() => import('./pages/Guidelines'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const Admin = lazy(() => import('./pages/Admin'));
const NotAuthorized = lazy(() => import('./pages/NotAuthorized'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Context: 인증 정보 및 Toast를 앱 전체에서 사용
export const AuthContext = createContext({
  anonymousUser: null,
  userId: null,
  loading: true,
  addToast: () => {},
});

export default function App() {
  const { anonymousUser, userId, loading } = useAnonymousAuth();
  const { toasts, addToast, removeToast } = useToast();

  return (
    <AuthContext.Provider value={{ anonymousUser, userId, loading, addToast }}>
      <BrowserRouter basename="/sidetalk">
        <div className="min-h-screen bg-slate-50">
          <Header />
          <main>
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/topics/:topicId" element={<TopicDetail />} />
                <Route path="/proposals" element={<Proposals />} />
                <Route path="/proposals/create" element={<CreateProposal />} />
                <Route path="/guidelines" element={<Guidelines />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/*" element={<Admin />} />
                <Route path="/not-authorized" element={<NotAuthorized />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>

          {/* 푸터 */}
          <footer className="mt-16 py-8 border-t border-slate-100 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-gradient-to-br from-agree-500 to-hot-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">S</div>
                  <span className="text-sm font-semibold text-slate-500">SideTalk</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <a href="/sidetalk/guidelines" className="hover:text-slate-600 transition-colors">운영 정책</a>
                  <a href="/sidetalk/privacy" className="hover:text-slate-600 transition-colors">개인정보</a>
                  <a href="/sidetalk/terms" className="hover:text-slate-600 transition-colors">이용약관</a>
                </div>
              </div>
            </div>
          </footer>

          {/* Toast 알림 */}
          <Toast toasts={toasts} onRemove={removeToast} />
        </div>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}
