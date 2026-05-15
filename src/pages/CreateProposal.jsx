// 주제 제안 페이지
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import TopicForm from '../components/TopicForm';
import { createProposal } from '../services/proposalService';
import { getProposalCount, incrementProposalCount } from '../utils/anonymousUser';

export default function CreateProposal() {
  const { userId, addToast } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data) => {
    if (!userId) { addToast?.('로그인이 필요합니다.', 'error'); return; }

    // 제안 횟수 제한 체크
    const { count } = getProposalCount();
    if (count >= 3) {
      addToast?.('1시간 내 주제 제안 횟수(3회)를 초과했습니다.', 'warning');
      return;
    }

    setLoading(true);
    try {
      await createProposal(data, userId);
      incrementProposalCount();
      addToast?.('주제가 제안되었습니다! 24시간 내 100명의 찬성을 받으면 승격됩니다.', 'success');
      navigate('/proposals');
    } catch (err) {
      addToast?.('주제 제안 중 오류가 발생했습니다.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container max-w-2xl">
      <h1 className="text-2xl font-extrabold text-slate-800 mb-2">🚀 새로운 주제 제안</h1>
      <p className="text-sm text-slate-500 mb-8">토론하고 싶은 주제를 제안해보세요.</p>
      <div className="card p-6 sm:p-8">
        <TopicForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
