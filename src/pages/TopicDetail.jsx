// 주제 상세 페이지
import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { AuthContext } from '../App';
import CommentForm from '../components/CommentForm';
import CommentList from '../components/CommentList';
import ReportModal from '../components/ReportModal';
import LoadingSpinner from '../components/LoadingSpinner';
import { CATEGORIES } from '../components/CategoryFilter';
import { getTopicById, incrementViewCount } from '../services/topicService';
import { getCommentsByTopic } from '../services/commentService';
import { createComment } from '../services/commentService';
import { voteTopic, likeComment, hasUserVoted } from '../services/voteService';
import { createReport, hasUserReported } from '../services/reportService';
import { timeAgo } from '../utils/dateUtils';

export default function TopicDetail() {
  const { topicId } = useParams();
  const { userId, addToast } = useContext(AuthContext);

  const [topic, setTopic] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commenting, setCommenting] = useState(false);
  const [voting, setVoting] = useState(false);
  const [userVote, setUserVote] = useState(null);
  const [commentSort, setCommentSort] = useState('createdAt');
  const [commentFilter, setCommentFilter] = useState('all');

  // 신고 모달
  const [reportModal, setReportModal] = useState({ open: false, targetId: '', targetType: '' });

  useEffect(() => {
    loadData();
  }, [topicId]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [topicData, commentsData] = await Promise.all([
        getTopicById(topicId),
        getCommentsByTopic(topicId, { sortBy: commentSort }),
      ]);
      setTopic(topicData);
      setComments(commentsData.comments);

      // 조회수 증가
      incrementViewCount(topicId).catch(() => {});

      // 사용자 투표 여부 확인
      if (userId) {
        const voted = await hasUserVoted('topic', topicId, userId);
        if (voted) setUserVote('voted');
      }
    } catch (err) {
      console.error('주제 로드 실패:', err);
      addToast?.('주제를 불러올 수 없습니다.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (voteType) => {
    if (!userId) { addToast?.('로그인이 필요합니다.', 'error'); return; }
    if (userVote) { addToast?.('이미 투표하셨습니다.', 'warning'); return; }
    setVoting(true);
    try {
      await voteTopic(topicId, voteType, userId);
      setUserVote(voteType);
      setTopic(prev => ({
        ...prev,
        [voteType === 'agree' ? 'agreeCount' : 'disagreeCount']:
          (prev[voteType === 'agree' ? 'agreeCount' : 'disagreeCount'] || 0) + 1,
      }));
      addToast?.('투표가 완료되었습니다!', 'success');
    } catch (err) {
      if (err.message === 'DUPLICATE_VOTE') {
        addToast?.('이미 투표하셨습니다.', 'warning');
        setUserVote('voted');
      } else {
        addToast?.('투표 중 오류가 발생했습니다.', 'error');
      }
    } finally {
      setVoting(false);
    }
  };

  const handleComment = async (data) => {
    if (!userId) throw new Error('로그인이 필요합니다.');
    setCommenting(true);
    try {
      await createComment(topicId, data, userId);
      const updated = await getCommentsByTopic(topicId, { sortBy: commentSort });
      setComments(updated.comments);
      setTopic(prev => ({ ...prev, commentCount: (prev.commentCount || 0) + 1 }));
      addToast?.('의견이 등록되었습니다!', 'success');
    } catch (err) {
      throw err;
    } finally {
      setCommenting(false);
    }
  };

  const handleLike = async (commentId) => {
    if (!userId) { addToast?.('로그인이 필요합니다.', 'error'); return; }
    try {
      await likeComment(commentId, userId);
      setComments(prev => prev.map(c =>
        c.id === commentId ? { ...c, likeCount: (c.likeCount || 0) + 1 } : c
      ));
    } catch (err) {
      if (err.message === 'DUPLICATE_VOTE') {
        addToast?.('이미 좋아요를 눌렀습니다.', 'warning');
      }
    }
  };

  const handleReport = async (reason, detail) => {
    if (!userId) { addToast?.('로그인이 필요합니다.', 'error'); return; }
    try {
      const already = await hasUserReported(reportModal.targetType, reportModal.targetId, userId);
      if (already) { addToast?.('이미 신고한 항목입니다.', 'warning'); return; }
      await createReport(reportModal.targetType, reportModal.targetId, reason, detail, userId);
      addToast?.('신고가 접수되었습니다.', 'success');
    } catch (err) {
      if (err.message === 'DUPLICATE_REPORT') {
        addToast?.('이미 신고한 항목입니다.', 'warning');
      } else {
        addToast?.('신고 처리 중 오류가 발생했습니다.', 'error');
      }
    }
  };

  if (loading) return <LoadingSpinner text="주제를 불러오는 중..." />;
  if (!topic) return (
    <div className="page-container text-center py-20">
      <p className="text-xl text-slate-500">주제를 찾을 수 없습니다.</p>
      <Link to="/" className="btn-primary mt-4 inline-block">홈으로</Link>
    </div>
  );

  const totalVotes = (topic.agreeCount || 0) + (topic.disagreeCount || 0);
  const agreePercent = totalVotes > 0 ? Math.round((topic.agreeCount / totalVotes) * 100) : 50;
  const chartData = [
    { name: '공감', value: topic.agreeCount || 0 },
    { name: '비판', value: topic.disagreeCount || 0 },
  ];
  const CHART_COLORS = ['#3b82f6', '#f97316'];
  const categoryInfo = CATEGORIES.find(c => c.value === topic.category) || { emoji: '📌', label: topic.category };

  const filteredComments = commentFilter === 'all'
    ? comments
    : comments.filter(c => c.side === commentFilter);

  return (
    <div className="page-container max-w-4xl">
      {/* 뒤로 가기 */}
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-slate-600 mb-6 transition-colors">
        ← 주제 목록으로
      </Link>

      {/* 주제 정보 */}
      <div className="card p-6 sm:p-8 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-slate-50 rounded-lg text-sm font-medium text-slate-600">
            {categoryInfo.emoji} {categoryInfo.label}
          </span>
          {topic.isHighlighted && <span className="hot-badge">🔥 HOT</span>}
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-3">{topic.title}</h1>
        <p className="text-slate-600 leading-relaxed mb-6">{topic.description}</p>

        {/* 투표 버튼 */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => handleVote('agree')}
            disabled={voting || !!userVote}
            className={`flex-1 py-4 rounded-2xl font-bold text-lg transition-all ${
              userVote === 'agree'
                ? 'bg-agree-500 text-white shadow-lg scale-[1.02]'
                : userVote ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-agree-50 text-agree-600 hover:bg-agree-100 hover:shadow-md active:scale-[0.98]'
            }`}
          >
            👍 공감 <span className="block text-2xl mt-1">{topic.agreeCount || 0}</span>
          </button>
          <button
            onClick={() => handleVote('disagree')}
            disabled={voting || !!userVote}
            className={`flex-1 py-4 rounded-2xl font-bold text-lg transition-all ${
              userVote === 'disagree'
                ? 'bg-disagree-500 text-white shadow-lg scale-[1.02]'
                : userVote ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-disagree-50 text-disagree-600 hover:bg-disagree-100 hover:shadow-md active:scale-[0.98]'
            }`}
          >
            👎 비판 <span className="block text-2xl mt-1">{topic.disagreeCount || 0}</span>
          </button>
        </div>

        {/* 비율 차트 */}
        {totalVotes > 0 && (
          <div className="flex items-center gap-6 p-4 bg-slate-50 rounded-2xl">
            <div className="w-32 h-32">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={chartData} cx="50%" cy="50%" innerRadius={30} outerRadius={55} dataKey="value" strokeWidth={0}>
                    {chartData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-agree-500" />
                <span className="text-sm text-slate-600">공감 {agreePercent}%</span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full bg-disagree-500" />
                <span className="text-sm text-slate-600">비판 {100 - agreePercent}%</span>
              </div>
              <p className="text-xs text-slate-400">총 {totalVotes}명 참여 · 💬 {topic.commentCount || 0}개 의견</p>
            </div>
          </div>
        )}

        {/* 주제 신고 */}
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100">
          <span className="text-xs text-slate-400">{timeAgo(topic.createdAt)}</span>
          <button
            onClick={() => setReportModal({ open: true, targetId: topicId, targetType: 'topic' })}
            className="text-xs text-slate-400 hover:text-danger-500 transition-colors"
          >
            🚨 주제 신고
          </button>
        </div>
      </div>

      {/* 댓글 작성 */}
      <div className="mb-6">
        <CommentForm onSubmit={handleComment} loading={commenting} />
      </div>

      {/* 댓글 리스트 */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800">💬 의견 ({comments.length})</h3>
          <div className="flex gap-2">
            {['all', 'agree', 'disagree'].map(f => (
              <button
                key={f}
                onClick={() => setCommentFilter(f)}
                className={`px-3 py-1 text-xs rounded-lg transition-all ${
                  commentFilter === f ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {f === 'all' ? '전체' : f === 'agree' ? '공감' : '비판'}
              </button>
            ))}
          </div>
        </div>
        <CommentList
          comments={filteredComments}
          onLike={handleLike}
          onReport={(id, type) => setReportModal({ open: true, targetId: id, targetType: type })}
          userId={userId}
        />
      </div>

      {/* 신고 모달 */}
      <ReportModal
        isOpen={reportModal.open}
        onClose={() => setReportModal({ open: false, targetId: '', targetType: '' })}
        onSubmit={handleReport}
        targetType={reportModal.targetType}
      />
    </div>
  );
}
