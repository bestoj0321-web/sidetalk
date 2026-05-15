// Cloud Functions 엔트리 포인트 - 모든 함수를 export
const { initializeApp } = require("firebase-admin/app");

// Firebase Admin SDK 초기화
initializeApp();

// Vote Triggers
const { onVoteCreated } = require("./voteTriggers");
exports.onVoteCreated = onVoteCreated;

// Comment Triggers
const { onCommentCreated } = require("./commentTriggers");
exports.onCommentCreated = onCommentCreated;

// Moderation Triggers
const { onReportCreated } = require("./moderationTriggers");
exports.onReportCreated = onReportCreated;

// Proposal Scheduler
const { scheduledCheckProposals } = require("./proposalScheduler");
exports.scheduledCheckProposals = scheduledCheckProposals;

// Admin Claims
const { setAdminClaim, removeAdminClaim } = require("./adminClaims");
exports.setAdminClaim = setAdminClaim;
exports.removeAdminClaim = removeAdminClaim;

// Admin Actions
const adminActions = require("./adminActions");
exports.adminUpdateTopicStatus = adminActions.adminUpdateTopicStatus;
exports.adminToggleTopicHighlight = adminActions.adminToggleTopicHighlight;
exports.adminDeleteTopic = adminActions.adminDeleteTopic;
exports.adminRestoreTopic = adminActions.adminRestoreTopic;
exports.adminHideComment = adminActions.adminHideComment;
exports.adminRestoreComment = adminActions.adminRestoreComment;
exports.adminDeleteComment = adminActions.adminDeleteComment;
exports.adminForceApproveProposal = adminActions.adminForceApproveProposal;
exports.adminForceExpireProposal = adminActions.adminForceExpireProposal;
exports.adminRejectProposal = adminActions.adminRejectProposal;

// User Profile Triggers
const { onUserCreate } = require("./userProfileTriggers");
exports.onUserCreate = onUserCreate;
