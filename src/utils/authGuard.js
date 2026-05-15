// Auth Guard 유틸리티 - ProtectedRoute 컴포넌트
import { Navigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';

export function AdminRoute({ isAdmin, loading, children }) {
  if (loading) return <LoadingSpinner text="권한을 확인하는 중..." />;
  if (!isAdmin) return <Navigate to="/not-authorized" replace />;
  return children;
}

export function SuperAdminRoute({ isSuperAdmin, loading, children }) {
  if (loading) return <LoadingSpinner text="권한을 확인하는 중..." />;
  if (!isSuperAdmin) return <Navigate to="/not-authorized" replace />;
  return children;
}
