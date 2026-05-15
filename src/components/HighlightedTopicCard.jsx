// HOT 강조 주제 카드 컴포넌트
import { Link } from 'react-router-dom';
import { CATEGORIES } from './CategoryFilter';

export default function HighlightedTopicCard({ topic }) {
  const totalVotes = (topic.agreeCount || 0) + (topic.disagreeCount || 0);
  const agreePercent = totalVotes > 0 ? Math.round((topic.agreeCount / totalVotes) * 100) : 50;
  const categoryInfo = CATEGORIES.find(c => c.value === topic.category) || { emoji: '📌', label: topic.category };

  return (
    <Link
      to={`/topics/${topic.id}`}
      className="block relative overflow-hidden rounded-2xl bg-gradient-to-br from-hot-500/10 via-agree-500/5 to-disagree-500/10 border border-hot-200/50 p-5 hover:shadow-float hover:-translate-y-1 transition-all duration-300 group"
    >
      {/* HOT 배지 */}
      <div className="absolute top-3 right-3">
        <span className="hot-badge">🔥 HOT</span>
      </div>

      {/* 카테고리 */}
      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/60 rounded-lg text-xs font-medium text-slate-600 mb-3">
        {categoryInfo.emoji} {categoryInfo.label}
      </span>

      {/* 제목 */}
      <h3 className="text-lg font-bold text-slate-800 mb-2 pr-16 group-hover:text-hot-600 transition-colors">
        {topic.title}
      </h3>

      {/* 설명 */}
      <p className="text-sm text-slate-500 mb-4 line-clamp-2">{topic.description}</p>

      {/* 통계 */}
      <div className="flex items-center gap-4 text-sm">
        <span className="font-semibold text-agree-600">👍 {topic.agreeCount || 0}</span>
        <span className="font-semibold text-disagree-600">👎 {topic.disagreeCount || 0}</span>
        <span className="text-slate-500">💬 {topic.commentCount || 0}</span>
      </div>

      {/* 비율 바 */}
      <div className="mt-3 vote-bar">
        <div className="flex h-full">
          <div className="vote-bar-agree" style={{ width: `${agreePercent}%` }} />
          <div className="vote-bar-disagree" style={{ width: `${100 - agreePercent}%` }} />
        </div>
      </div>
    </Link>
  );
}
