// 관리자 Auth 훅
import { useState, useEffect } from 'react';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../services/firebase';

export function useAdminAuth() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user && !user.isAnonymous) {
        setCurrentUser(user);
        await refreshAdminClaim(user);
      } else {
        setCurrentUser(null);
        setIsAdmin(false);
        setIsSuperAdmin(false);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const refreshAdminClaim = async (user) => {
    try {
      const tokenResult = await (user || auth.currentUser).getIdTokenResult(true);
      const claims = tokenResult.claims;
      setIsAdmin(claims.admin === true);
      setIsSuperAdmin(claims.superAdmin === true);
      return claims;
    } catch (err) {
      console.error('Claims 확인 실패:', err);
      setIsAdmin(false);
      setIsSuperAdmin(false);
      return {};
    }
  };

  const login = async (email, password) => {
    if (!auth) throw new Error('Firebase가 설정되지 않았습니다.');
    const result = await signInWithEmailAndPassword(auth, email, password);
    const claims = await refreshAdminClaim(result.user);
    if (!claims.admin) {
      await signOut(auth);
      throw new Error('NOT_ADMIN');
    }
    return result.user;
  };

  const logout = async () => {
    if (auth) await signOut(auth);
    setCurrentUser(null);
    setIsAdmin(false);
    setIsSuperAdmin(false);
  };

  return { currentUser, isAdmin, isSuperAdmin, loading, login, logout, refreshAdminClaim };
}
