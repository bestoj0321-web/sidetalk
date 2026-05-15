// 주제 제안 폼 컴포넌트
import { useState } from 'react';
import { CATEGORIES } from './CategoryFilter';
import { validateUserContent } from '../utils/moderation';

export default function TopicForm({ onSubmit, loading }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('society');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (title.trim().length < 10) {
      setError('주제 제목은 최소 10자 이상 입력해주세요.');
      return;
    }
    if (description.trim().length < 20) {
      setError('주제 설명은 최소 20자 이상 입력해주세요.');
      return;
    }

    const titleCheck = validateUserContent(title);
    if (!titleCheck.isValid) {
      setError(titleCheck.reasons[0]);
      return;
    }

    const descCheck = validateUserContent(description);
    if (!descCheck.isValid) {
      setError(descCheck.reasons[0]);
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      category,
      reason: reason.trim(),
    });
  };

  const filteredCategories = CATEGORIES.filter(c => c.value !== 'all');

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">주제 제목 *</label>
        <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="토론하고 싶은 주제를 입력해주세요 (최소 10자)" className="input-field" maxLength={100} />
        <span className="text-xs text-slate-400 mt-1 block">{title.length}/100</span>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">주제 설명 *</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="주제에 대한 상세 설명을 입력해주세요 (최소 20자)" className="input-field h-28 resize-none" maxLength={500} />
        <span className="text-xs text-slate-400 mt-1 block">{description.length}/500</span>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">카테고리 *</label>
        <select value={category} onChange={e => setCategory(e.target.value)} className="input-field">
          {filteredCategories.map(cat => (
            <option key={cat.value} value={cat.value}>{cat.emoji} {cat.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">제안 이유</label>
        <textarea value={reason} onChange={e => setReason(e.target.value)} placeholder="이 주제를 제안하는 이유를 알려주세요 (선택)" className="input-field h-20 resize-none" maxLength={300} />
      </div>

      {error && <p className="text-sm text-danger-500 bg-danger-50 p-3 rounded-xl">{error}</p>}

      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? '제출 중...' : '🚀 주제 제안하기'}
      </button>

      <p className="text-xs text-slate-400 text-center">
        제안된 주제는 24시간 내 100명 이상의 찬성을 받으면 메인 주제로 승격됩니다.
      </p>
    </form>
  );
}
