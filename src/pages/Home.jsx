// 메인 홈 페이지
import { useState, useEffect, useContext } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../App';
import TopicCard from '../components/TopicCard';
import HighlightedTopicCard from '../components/HighlightedTopicCard';
import CategoryFilter from '../components/CategoryFilter';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { isFirebaseConfigured } from '../services/firebase';

// Firebase가 설정되지 않았을 때 보여줄 데모 데이터
const DEMO_TOPICS = [
  { id: 'demo1', title: '회사에서 재택근무는 계속 유지되어야 할까?', description: '재택근무 유지에 대한 공감과 비판 의견을 나누는 주제입니다.', category: 'work', agreeCount: 120, disagreeCount: 85, commentCount: 40, viewCount: 1200, isHighlighted: true, createdAt: new Date() },
  { id: 'demo2', title: 'AI가 만든 콘텐츠도 저작권을 인정해야 할까?', description: 'AI 생성물의 저작권 인정 여부에 대한 토론 주제입니다.', category: 'technology', agreeCount: 200, disagreeCount: 150, commentCount: 80, viewCount: 2500, isHighlighted: true, createdAt: new Date() },
  { id: 'demo3', title: '대학 졸업장이 여전히 중요할까?', description: '학력의 가치에 대해 논의합니다.', category: 'education', agreeCount: 90, disagreeCount: 110, commentCount: 55, viewCount: 1800, isHighlighted: true, createdAt: new Date() },
  { id: 'demo4', title: 'SNS 실명제를 도입해야 할까?', description: 'SNS 실명제 찬반 토론입니다.', category: 'society', agreeCount: 60, disagreeCount: 140, commentCount: 30, viewCount: 900, isHighlighted: false, createdAt: new Date() },
  { id: 'demo5', title: '채식주의가 환경 보호에 실질적으로 도움이 될까?', description: '채식과 환경의 관계를 논의합니다.', category: 'environment', agreeCount: 75, disagreeCount: 45, commentCount: 20, viewCount: 600, isHighlighted: false, createdAt: new Date() },
  { id: 'demo6', title: '주 4일 근무제가 생산성을 높일까?', description: '근무 시간 단축과 생산성의 관계를 토론합니다.', category: 'work', agreeCount: 180, disagreeCount: 30, commentCount: 45, viewCount: 1500, isHighlighted: false, createdAt: new Date() },
  { id: 'demo7', title: '현금 없는 사회가 바람직할까?', description: '디지털 결제만으로 충분한지 논의합니다.', category: 'economy', agreeCount: 95, disagreeCount: 85, commentCount: 35, viewCount: 800, isHighlighted: false, createdAt: new Date() },
  { id: 'demo8', title: '반려동물 등록제를 강화해야 할까?', description: '반려동물 관련 정책을 논의합니다.', category: 'lifestyle', agreeCount: 130, disagreeCount: 40, commentCount: 25, viewCount: 700, isHighlighted: false, createdAt: new Date() },
  { id: 'demo9', title: 'K-콘텐츠의 글로벌 확장은 긍정적인가?', description: '한류의 글로벌 확산에 대한 다양한 시각을 공유합니다.', category: 'culture', agreeCount: 160, disagreeCount: 20, commentCount: 15, viewCount: 500, isHighlighted: false, createdAt: new Date() },
];

// 동적 import로 Firebase 서비스 로드 (설정 시에만)
let topicServiceModule = null;
async function loadTopicService() {
  if (!topicServiceModule && isFirebaseConfigured) {
    topicServiceModule = await import('../services/topicService');
  }
  return topicServiceModule;
}

export default function Home() {
  const { userId } = useContext(AuthContext);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  const [topics, setTopics] = useState([]);
  const [hotTopics, setHotTopics] = useState([]);
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [lastDoc, setLastDoc] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadTopics(true);
    loadHotTopics();
  }, [category, sortBy]);

  const loadHotTopics = async () => {
    if (!isFirebaseConfigured) {
      setHotTopics(DEMO_TOPICS.filter(t => t.isHighlighted));
      return;
    }
    try {
      const svc = await loadTopicService();
      const hot = await svc.getHotTopics();
      setHotTopics(hot);
    } catch (err) {
      console.error('HOT 주제 로드 실패:', err);
    }
  };

  const loadTopics = async (reset = false) => {
    if (reset) { setLoading(true); setLastDoc(null); }
    else { setLoadingMore(true); }

    if (!isFirebaseConfigured) {
      // 데모 모드: 카테고리 필터링만 적용
      let filtered = DEMO_TOPICS;
      if (category && category !== 'all') {
        filtered = filtered.filter(t => t.category === category);
      }
      setTopics(filtered);
      setHasMore(false);
      setLoading(false);
      setLoadingMore(false);
      return;
    }

    try {
      const svc = await loadTopicService();
      const result = await svc.getTopics({
        sortBy, category, lastDoc: reset ? null : lastDoc, pageSize: 12,
      });
      if (reset) setTopics(result.topics);
      else setTopics(prev => [...prev, ...result.topics]);
      setLastDoc(result.lastDoc);
      setHasMore(result.topics.length >= 12);
    } catch (err) {
      console.error('주제 로드 실패:', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const filteredTopics = searchQuery
    ? topics.filter(t =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : topics;

  const sortOptions = [
    { value: 'createdAt', label: '최신순' },
    { value: 'popular', label: '인기순' },
    { value: 'hot', label: 'HOT순' },
  ];

  return (
    <div className="page-container">
      {/* Firebase 미설정 안내 */}
      {!isFirebaseConfigured && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-2xl text-sm text-yellow-700">
          ⚠️ <strong>데모 모드:</strong> Firebase가 설정되지 않아 샘플 데이터를 표시합니다. 
          실제 사용하려면 <code className="bg-yellow-100 px-1 rounded">.env</code> 파일에 Firebase 설정값을 입력해주세요.
        </div>
      )}

      {/* 히어로 섹션 */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-3">
          공감과 비판, <span className="bg-gradient-to-r from-agree-500 to-hot-500 bg-clip-text text-transparent">당신의 목소리</span>
        </h1>
        <p className="text-slate-500 max-w-lg mx-auto">
          다양한 주제에 대해 익명으로 자유롭게 의견을 나눠보세요.
        </p>
      </div>

      {/* HOT 주제 섹션 */}
      {hotTopics.length > 0 && (
        <section className="mb-10">
          <h2 className="section-title flex items-center gap-2">
            🔥 <span>HOT 주제</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hotTopics.map(topic => (
              <HighlightedTopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        </section>
      )}

      {/* 필터 & 정렬 */}
      <section className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <h2 className="section-title mb-0">📋 전체 주제</h2>
          <div className="flex items-center gap-2">
            {sortOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => setSortBy(opt.value)}
                className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
                  sortBy === opt.value
                    ? 'bg-slate-800 text-white'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <CategoryFilter selected={category} onChange={setCategory} />
      </section>

      {/* 주제 카드 그리드 */}
      {loading ? (
        <LoadingSpinner text="주제를 불러오는 중..." />
      ) : filteredTopics.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="주제가 없습니다"
          description={searchQuery ? `"${searchQuery}" 검색 결과가 없습니다.` : "아직 등록된 주제가 없습니다. 새로운 주제를 제안해보세요!"}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {filteredTopics.map(topic => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
          {hasMore && !searchQuery && (
            <div className="text-center">
              <button onClick={() => loadTopics(false)} disabled={loadingMore} className="btn-outline">
                {loadingMore ? '로딩 중...' : '더 보기'}
              </button>
            </div>
          )}
        </>
      )}

      {/* 하단 CTA */}
      <div className="mt-12 text-center card p-8 bg-gradient-to-r from-agree-50 to-hot-50">
        <h3 className="text-xl font-bold text-slate-800 mb-3">새로운 주제를 제안해보세요!</h3>
        <p className="text-sm text-slate-500 mb-5">100명의 찬성을 받으면 메인 주제로 승격됩니다.</p>
        <div className="flex justify-center gap-3">
          <Link to="/proposals/create" className="btn-primary">+ 주제 제안</Link>
          <Link to="/proposals" className="btn-outline">후보 주제 보기</Link>
        </div>
      </div>
    </div>
  );
}
