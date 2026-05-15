// Firestore 페이지네이션 훅
import { useState, useCallback } from 'react';

export function usePagination(pageSize = 10) {
  const [lastDoc, setLastDoc] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const reset = useCallback(() => {
    setLastDoc(null);
    setHasMore(true);
    setLoading(false);
  }, []);

  return { lastDoc, setLastDoc, hasMore, setHasMore, loading, setLoading, pageSize, reset };
}
