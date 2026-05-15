// 관리자 대시보드 메인 페이지
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../hooks/useAdminAuth';
import LoadingSpinner from '../components/LoadingSpinner';
import AdminSummaryCards from '../components/admin/AdminSummaryCards';
import AdminTopicTable from '../components/admin/AdminTopicTable';
import AdminProposalTable from '../components/admin/AdminProposalTable';
import AdminCommentTable from '../components/admin/AdminCommentTable';
import AdminReportTable from '../components/admin/AdminReportTable';
import AdminActionLogTable from '../components/admin/AdminActionLogTable';
import AdminSystemLogTable from '../components/admin/AdminSystemLogTable';
import AdminUserTable from '../components/admin/AdminUserTable';
import {
  getAdminSummary, getAllTopicsForAdmin, getAllProposalsForAdmin,
  getAllCommentsForAdmin, getAdminLogs, getSystemLogs,
} from '../services/adminService';
import { getAllReportsForAdmin } from '../services/reportService';
import * as callable from '../services/callableService';

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'topics', label: 'Topics', icon: '📋' },
  { id: 'proposals', label: 'Proposals', icon: '💡' },
  { id: 'comments', label: 'Comments', icon: '💬' },
  { id: 'reports', label: 'Reports', icon: '🚨' },
  { id: 'adminLogs', label: 'Admin Logs', icon: '📝' },
  { id: 'systemLogs', label: 'System Logs', icon: '⚙️' },
  { id: 'users', label: 'Admin Users', icon: '👥' },
];

export default function Admin() {
  const { currentUser, isAdmin, isSuperAdmin, loading: authLoading, logout } = useAdminAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  // 데이터 상태
  const [summary, setSummary] = useState({});
  const [topics, setTopics] = useState([]);
  const [proposals, setProposals] = useState([]);
  const [comments, setComments] = useState([]);
  const [reports, setReports] = useState([]);
  const [adminLogs, setAdminLogs] = useState([]);
  const [systemLogs, setSystemLogs] = useState([]);

  useEffect(() => {
    if (!authLoading && !isAdmin) {
      navigate('/admin/login');
    }
  }, [authLoading, isAdmin, navigate]);

  useEffect(() => {
    if (isAdmin) loadTabData(activeTab);
  }, [activeTab, isAdmin]);

  const loadTabData = async (tab) => {
    setLoading(true);
    try {
      switch (tab) {
        case 'dashboard':
          setSummary(await getAdminSummary());
          break;
        case 'topics':
          setTopics(await getAllTopicsForAdmin());
          break;
        case 'proposals':
          setProposals(await getAllProposalsForAdmin());
          break;
        case 'comments':
          setComments(await getAllCommentsForAdmin());
          break;
        case 'reports':
          setReports(await getAllReportsForAdmin());
          break;
        case 'adminLogs':
          setAdminLogs(await getAdminLogs());
          break;
        case 'systemLogs':
          setSystemLogs(await getSystemLogs());
          break;
      }
    } catch (err) {
      console.error(`${tab} 데이터 로드 실패:`, err);
    } finally {
      setLoading(false);
    }
  };

  const handleTopicAction = async (action, topic) => {
    try {
      switch (action) {
        case 'toggleHighlight':
          await callable.adminToggleTopicHighlight({ topicId: topic.id });
          break;
        case 'hide':
          await callable.adminUpdateTopicStatus({ topicId: topic.id, status: 'hidden', reason: '관리자 숨김 처리' });
          break;
        case 'restore':
          await callable.adminRestoreTopic({ topicId: topic.id });
          break;
        case 'delete':
          if (confirm('정말 삭제하시겠습니까?')) await callable.adminDeleteTopic({ topicId: topic.id });
          break;
      }
      loadTabData('topics');
    } catch (err) {
      alert('작업 실패: ' + (err.message || '알 수 없는 오류'));
    }
  };

  const handleProposalAction = async (action, proposal) => {
    try {
      switch (action) {
        case 'forceApprove':
          await callable.adminForceApproveProposal({ proposalId: proposal.id });
          break;
        case 'forceExpire':
          await callable.adminForceExpireProposal({ proposalId: proposal.id });
          break;
        case 'reject':
          await callable.adminRejectProposal({ proposalId: proposal.id });
          break;
      }
      loadTabData('proposals');
    } catch (err) {
      alert('작업 실패: ' + (err.message || '알 수 없는 오류'));
    }
  };

  const handleCommentAction = async (action, comment) => {
    try {
      switch (action) {
        case 'hide':
          await callable.adminHideComment({ commentId: comment.id, reason: '관리자 숨김 처리' });
          break;
        case 'restore':
          await callable.adminRestoreComment({ commentId: comment.id });
          break;
        case 'delete':
          if (confirm('정말 삭제하시겠습니까?')) await callable.adminDeleteComment({ commentId: comment.id });
          break;
      }
      loadTabData('comments');
    } catch (err) {
      alert('작업 실패: ' + (err.message || '알 수 없는 오류'));
    }
  };

  const handleSetAdmin = async (email) => {
    try {
      await callable.setAdminClaim({ email });
      alert(`${email}에 관리자 권한이 부여되었습니다.`);
    } catch (err) {
      alert('권한 부여 실패: ' + (err.message || '알 수 없는 오류'));
    }
  };

  const handleRemoveAdmin = async (uid) => {
    try {
      await callable.removeAdminClaim({ targetUid: uid });
      alert('관리자 권한이 회수되었습니다.');
    } catch (err) {
      alert('권한 회수 실패: ' + (err.message || '알 수 없는 오류'));
    }
  };

  if (authLoading) return <LoadingSpinner text="인증 확인 중..." />;
  if (!isAdmin) return null;

  const visibleTabs = TABS.filter(t => t.id !== 'users' || isSuperAdmin);

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      {/* 사이드바 */}
      <aside className="w-56 bg-white border-r border-slate-100 p-4 hidden lg:block">
        <div className="mb-6">
          <p className="text-xs text-slate-400 mb-1">관리자</p>
          <p className="text-sm font-semibold text-slate-700 truncate">{currentUser?.email}</p>
          <span className="inline-block mt-1 px-2 py-0.5 text-xs font-semibold rounded-full bg-hot-100 text-hot-700">
            {isSuperAdmin ? 'superAdmin' : 'admin'}
          </span>
        </div>
        <nav className="space-y-1">
          {visibleTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </nav>
        <button onClick={logout} className="w-full mt-6 px-3 py-2.5 text-sm text-danger-500 hover:bg-danger-50 rounded-xl transition-all">
          🚪 로그아웃
        </button>
      </aside>

      {/* 모바일 탭바 */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 z-30 overflow-x-auto">
        <div className="flex px-2 py-2 gap-1">
          {visibleTabs.slice(0, 5).map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 text-xs font-medium rounded-lg ${activeTab === tab.id ? 'bg-slate-800 text-white' : 'text-slate-500'}`}
            >
              {tab.icon}
            </button>
          ))}
        </div>
      </div>

      {/* 메인 컨텐츠 */}
      <main className="flex-1 p-6 lg:p-8 pb-20 lg:pb-8">
        <div className="max-w-6xl">
          <h2 className="text-2xl font-extrabold text-slate-800 mb-6">
            {TABS.find(t => t.id === activeTab)?.icon} {TABS.find(t => t.id === activeTab)?.label}
          </h2>

          {loading ? <LoadingSpinner /> : (
            <>
              {activeTab === 'dashboard' && <AdminSummaryCards summary={summary} />}
              {activeTab === 'topics' && <AdminTopicTable topics={topics} onAction={handleTopicAction} />}
              {activeTab === 'proposals' && <AdminProposalTable proposals={proposals} onAction={handleProposalAction} />}
              {activeTab === 'comments' && <AdminCommentTable comments={comments} onAction={handleCommentAction} />}
              {activeTab === 'reports' && <AdminReportTable reports={reports} />}
              {activeTab === 'adminLogs' && <AdminActionLogTable logs={adminLogs} />}
              {activeTab === 'systemLogs' && <AdminSystemLogTable logs={systemLogs} />}
              {activeTab === 'users' && isSuperAdmin && <AdminUserTable onSetAdmin={handleSetAdmin} onRemoveAdmin={handleRemoveAdmin} />}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
