// 주제 카드 컴포넌트
import { Link } from 'react-router-dom';
import { timeAgo } from '../utils/dateUtils';
import { CATEGORIES } from './CategoryFilter';

export default function TopicCard({ topic }) {
  const totalVotes = (topic.agreeCount || 0) + (topic.disagreeCount || 0);
  const agreePercent = totalVotes > 0 ? Math.round((topic.agreeCount / totalVotes) * 100) : 50;
  const categoryInfo = CATEGORIES.find(c => c.value === topic.category) || { emoji: '📌', label: topic.category };

  return (
    <Link to={`/topics/${topic.id}`} className="card p-5 block group hover:-translate-y-1 transition-all duration-300">
      {/* 상단: 카테고리 + HOT 배지 */}
      <div className="flex items-center justify-between mb-3">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-50 rounded-lg text-xs font-medium text-slate-500">
          {categoryInfo.emoji} {categoryInfo.label}
        </span>
        {topic.isHighlighted && (
          <span className="hot-badge">🔥 HOT</span>
        )}
      </div>

      {/* 제목 */}
      <h3 className="text-base font-bold text-slate-800 mb-2 line-clamp-2 group-hover:text-agree-600 transition-colors">
        {topic.title}
      </h3>

      {/* 설명 */}
      <p className="text-sm text-slate-500 mb-4 line-clamp-2">{topic.description}</p>

      {/* 투표 비율 바 */}
      <div className="mb-3">
        <div className="flex justify-between text-xs font-medium mb-1.5">
          <span className="text-agree-600">공감 {topic.agreeCount || 0}</span>
          <span className="text-disagree-600">비판 {topic.disagreeCount || 0}</span>
        </div>
        <div className="vote-bar">
          <div className="flex h-full">
            <div className="vote-bar-agree" style={{ width: `${agreePercent}%` }} />
            <div className="vote-bar-disagree" style={{ width: `${100 - agreePercent}%` }} />
          </div>
        </div>
      </div>

      {/* 하단 정보 */}
      <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-50">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">💬 {topic.commentCount || 0}</span>
          <span className="flex items-center gap-1">👁️ {topic.viewCount || 0}</span>
        </div>
        <span>{timeAgo(topic.createdAt)}</span>
      </div>
    </Link>
  );
}
