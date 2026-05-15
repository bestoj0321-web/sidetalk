// 댓글 작성 폼 컴포넌트
import { useState } from 'react';
import { validateUserContent } from '../utils/moderation';
import { validateCommentLength, checkCommentCooldown } from '../utils/validators';
import { getLastCommentTime, setLastCommentTime } from '../utils/anonymousUser';

export default function CommentForm({ onSubmit, loading }) {
  const [content, setContent] = useState('');
  const [side, setSide] = useState('agree');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // 쿨다운 체크
    if (!checkCommentCooldown(getLastCommentTime())) {
      setError('30초 후에 다시 작성할 수 있습니다.');
      return;
    }

    // 길이 체크
    if (!validateCommentLength(content)) {
      setError('댓글은 최소 5자 이상 입력해주세요.');
      return;
    }

    // 콘텐츠 필터링
    const validation = validateUserContent(content);
    if (!validation.isValid) {
      setError(validation.reasons[0]);
      return;
    }

    try {
      await onSubmit({ content: content.trim(), side });
      setContent('');
      setLastCommentTime();
    } catch (err) {
      setError(err.message || '댓글 작성 중 오류가 발생했습니다.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-5">
      <h4 className="font-semibold text-slate-800 mb-4">💬 의견 남기기</h4>

      {/* 입장 선택 */}
      <div className="flex gap-2 mb-4">
        <button
          type="button"
          onClick={() => setSide('agree')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
            side === 'agree'
              ? 'bg-agree-500 text-white shadow-md'
              : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
          }`}
        >
          👍 공감
        </button>
        <button
          type="button"
          onClick={() => setSide('disagree')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
            side === 'disagree'
              ? 'bg-disagree-500 text-white shadow-md'
              : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
          }`}
        >
          👎 비판
        </button>
      </div>

      {/* 입력 */}
      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder={`${side === 'agree' ? '공감' : '비판'} 의견을 작성해주세요... (최소 5자)`}
        className="input-field h-24 resize-none mb-3"
        maxLength={500}
      />

      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400">{content.length}/500</span>
        <button type="submit" disabled={loading || content.trim().length < 5} className={side === 'agree' ? 'btn-agree text-sm' : 'btn-disagree text-sm'}>
          {loading ? '작성 중...' : '의견 등록'}
        </button>
      </div>

      {error && <p className="mt-3 text-sm text-danger-500 bg-danger-50 p-3 rounded-xl">{error}</p>}
    </form>
  );
}
