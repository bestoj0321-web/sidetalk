// Callable Functions 래퍼
import { functions } from './firebase';
import { httpsCallable } from 'firebase/functions';

function callFunction(name) {
  return httpsCallable(functions, name);
}

// 관리자 Callable Functions
export const adminUpdateTopicStatus = (data) => callFunction('adminUpdateTopicStatus')(data);
export const adminToggleTopicHighlight = (data) => callFunction('adminToggleTopicHighlight')(data);
export const adminDeleteTopic = (data) => callFunction('adminDeleteTopic')(data);
export const adminHideComment = (data) => callFunction('adminHideComment')(data);
export const adminRestoreComment = (data) => callFunction('adminRestoreComment')(data);
export const adminDeleteComment = (data) => callFunction('adminDeleteComment')(data);
export const adminForceApproveProposal = (data) => callFunction('adminForceApproveProposal')(data);
export const adminForceExpireProposal = (data) => callFunction('adminForceExpireProposal')(data);
export const adminRejectProposal = (data) => callFunction('adminRejectProposal')(data);
export const adminRestoreTopic = (data) => callFunction('adminRestoreTopic')(data);
export const setAdminClaim = (data) => callFunction('setAdminClaim')(data);
export const removeAdminClaim = (data) => callFunction('removeAdminClaim')(data);
