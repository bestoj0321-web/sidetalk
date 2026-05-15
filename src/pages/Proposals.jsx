// 후보 주제 목록 페이지
import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../App';
import ProposalCard from '../components/ProposalCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { getPendingProposals } from '../services/proposalService';
import { approveProposalVote } from '../services/voteService';

export default function Proposals() {
  const { userId, addToast } = useContext(AuthContext);
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approvingId, setApprovingId] = useState(null);

  useEffect(() => { loadProposals(); }, []);

  const loadProposals = async () => {
    setLoading(true);
    try {
      const data = await getPendingProposals();
      setProposals(data);
    } catch (err) {
      console.error('후보 주제 로드 실패:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (proposalId) => {
    if (!userId) { addToast?.('로그인이 필요합니다.', 'error'); return; }
    setApprovingId(proposalId);
    try {
      await approveProposalVote(proposalId, userId);
      setProposals(prev => prev.map(p =>
        p.id === proposalId ? { ...p, approvalCount: (p.approvalCount || 0) + 1 } : p
      ));
      addToast?.('상정 찬성이 완료되었습니다!', 'success');
    } catch (err) {
      if (err.message === 'DUPLICATE_VOTE') {
        addToast?.('이미 찬성하셨습니다.', 'warning');
      } else {
        addToast?.('처리 중 오류가 발생했습니다.', 'error');
      }
    } finally {
      setApprovingId(null);
    }
  };

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">📋 후보 주제</h1>
          <p className="text-sm text-slate-500 mt-1">24시간 내 100명 찬성 시 메인 주제로 승격됩니다.</p>
        </div>
        <Link to="/proposals/create" className="btn-primary text-sm">+ 주제 제안</Link>
      </div>

      {loading ? (
        <LoadingSpinner text="후보 주제를 불러오는 중..." />
      ) : proposals.length === 0 ? (
        <EmptyState icon="📭" title="아직 후보 주제가 없습니다" description="새로운 주제를 제안해보세요!" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {proposals.map(p => (
            <ProposalCard
              key={p.id}
              proposal={p}
              onApprove={handleApprove}
              approving={approvingId === p.id}
              userId={userId}
            />
          ))}
        </div>
      )}
    </div>
  );
}
