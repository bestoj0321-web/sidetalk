// 댓글 리스트 컴포넌트
import { useState } from 'react';
import { timeAgo } from '../utils/dateUtils';

export default function CommentList({ comments, onLike, onReport, userId }) {
  const [liking, setLiking] = useState({});

  const handleLike = async (commentId) => {
    if (liking[commentId]) return;
    setLiking(prev => ({ ...prev, [commentId]: true }));
    try {
      await onLike(commentId);
    } catch (err) {
      // 에러는 부모에서 처리
    } finally {
      setLiking(prev => ({ ...prev, [commentId]: false }));
    }
  };

  if (!comments || comments.length === 0) {
    return (
      <div className="text-center py-8 text-slate-400 text-sm">
        아직 의견이 없습니다. 첫 번째 의견을 남겨보세요!
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {comments.map(comment => (
        <div key={comment.id} className={`p-4 rounded-xl border transition-all hover:shadow-sm ${
          comment.side === 'agree'
            ? 'bg-agree-50/50 border-agree-100'
            : 'bg-disagree-50/50 border-disagree-100'
        }`}>
          {/* 상단: 닉네임 + 입장 */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                comment.side === 'agree' ? 'bg-agree-100 text-agree-700' : 'bg-disagree-100 text-disagree-700'
              }`}>
                {comment.side === 'agree' ? '👍 공감' : '👎 비판'}
              </span>
              <span className="text-sm font-medium text-slate-600">{comment.anonymousName}</span>
            </div>
            <span className="text-xs text-slate-400">{timeAgo(comment.createdAt)}</span>
          </div>

          {/* 내용 */}
          <p className="text-sm text-slate-700 leading-relaxed mb-3">{comment.content}</p>

          {/* 하단: 좋아요 + 신고 */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleLike(comment.id)}
              disabled={liking[comment.id]}
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-agree-500 transition-colors"
            >
              ❤️ <span>{comment.likeCount || 0}</span>
            </button>
            <button
              onClick={() => onReport(comment.id, 'comment')}
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-danger-500 transition-colors"
            >
              🚨 신고
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
