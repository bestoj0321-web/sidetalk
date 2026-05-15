// Firebase Anonymous Auth 자동 로그인 훅
import { useState, useEffect } from 'react';
import { signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../services/firebase';
import { saveUserId, getLocalUserId } from '../utils/anonymousUser';

export function useAnonymousAuth() {
  const [anonymousUser, setAnonymousUser] = useState(null);
  const [userId, setUserId] = useState(getLocalUserId());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Firebase가 설정되지 않은 경우 로컬 UID로 폴백
    if (!isFirebaseConfigured || !auth) {
      setUserId(getLocalUserId());
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setAnonymousUser(user);
        setUserId(user.uid);
        saveUserId(user.uid);
        setLoading(false);
      } else {
        try {
          await signInAnonymously(auth);
        } catch (error) {
          console.error('익명 로그인 실패:', error);
          setUserId(getLocalUserId());
          setLoading(false);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  const ensureAnonymousLogin = async () => {
    if (!isFirebaseConfigured || !auth) return null;
    if (auth.currentUser) return auth.currentUser;
    try {
      const result = await signInAnonymously(auth);
      return result.user;
    } catch (error) {
      console.error('익명 로그인 실패:', error);
      return null;
    }
  };

  return { anonymousUser, userId, loading, ensureAnonymousLogin };
}
