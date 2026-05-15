// 카테고리 필터 컴포넌트
const CATEGORIES = [
  { value: 'all', label: '전체', emoji: '🌐' },
  { value: 'society', label: '사회', emoji: '🏛️' },
  { value: 'work', label: '직장', emoji: '💼' },
  { value: 'technology', label: '기술', emoji: '💻' },
  { value: 'culture', label: '문화', emoji: '🎨' },
  { value: 'lifestyle', label: '생활', emoji: '🏠' },
  { value: 'education', label: '교육', emoji: '📚' },
  { value: 'economy', label: '경제', emoji: '💰' },
  { value: 'environment', label: '환경', emoji: '🌿' },
  { value: 'health', label: '건강', emoji: '🏥' },
  { value: 'relationship', label: '관계', emoji: '💬' },
  { value: 'other', label: '기타', emoji: '📌' },
];

export { CATEGORIES };

export default function CategoryFilter({ selected, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map(cat => (
        <button
          key={cat.value}
          onClick={() => onChange(cat.value)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            selected === cat.value
              ? 'bg-agree-500 text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
          }`}
        >
          <span>{cat.emoji}</span>
          <span>{cat.label}</span>
        </button>
      ))}
    </div>
  );
}
