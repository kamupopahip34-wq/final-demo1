
import React, { useState } from 'react';
import { Check, X, AlertTriangle, Eye, Image as ImageIcon } from 'lucide-react';
import { TaskClaim, Task, User, ClaimStatus } from '../../types';

interface ProofsProps {
  claims: TaskClaim[];
  setClaims: React.Dispatch<React.SetStateAction<TaskClaim[]>>;
  tasks: Task[];
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  currentUser: User;
  addLog: (action: string, performedBy: string, targetId?: string) => void;
}

const AdminProofs: React.FC<ProofsProps> = ({ claims, setClaims, tasks, users, setUsers, currentUser, addLog }) => {
  const [reviewingClaim, setReviewingClaim] = useState<TaskClaim | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const handleReview = (status: ClaimStatus) => {
    if (!reviewingClaim) return;
    if (status === 'REJECTED' && !rejectionReason) {
      alert('Please provide a rejection reason.');
      return;
    }

    setClaims(prev => prev.map(c => c.id === reviewingClaim.id ? { ...c, status, rejectionReason } : c));
    
    if (status === 'APPROVED') {
      const task = tasks.find(t => t.id === reviewingClaim.taskId);
      if (task) {
        setUsers(prev => prev.map(u => u.id === reviewingClaim.userId ? {
          ...u,
          balance: u.balance + task.reward,
          stats: { ...u.stats, tasksCompleted: u.stats.tasksCompleted + 1, totalEarnings: u.stats.totalEarnings + task.reward }
        } : u));
      }
    } else {
       setUsers(prev => prev.map(u => u.id === reviewingClaim.userId ? {
          ...u,
          stats: { ...u.stats, tasksRejected: u.stats.tasksRejected + 1 }
        } : u));
    }

    addLog(`Reviewed claim: ${status}`, currentUser.email, reviewingClaim.id);
    setReviewingClaim(null);
    setRejectionReason('');
  };

  const pendingClaims = claims.filter(c => c.status === 'PENDING');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Task Proof Review</h1>
        <p className="text-slate-500">Verify user submissions to award rewards.</p>
      </div>

      {pendingClaims.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400">
          <ImageIcon size={48} strokeWidth={1.5} className="mb-4" />
          <p className="font-medium">All clear! No pending proofs to review.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pendingClaims.map((claim) => {
            const task = tasks.find(t => t.id === claim.taskId);
            const user = users.find(u => u.id === claim.userId);
            return (
              <div key={claim.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col group">
                <div className="h-48 relative overflow-hidden bg-slate-100">
                  <img src={claim.proofImage} alt="Proof" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded text-white text-[10px] font-bold">
                    SUBMITTED: {new Date(claim.submittedAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="p-5 flex-1">
                  <h3 className="font-bold text-slate-900 mb-1">{task?.title || 'Unknown Task'}</h3>
                  <p className="text-xs text-slate-500 mb-4">By: {user?.email}</p>
                  <button 
                    onClick={() => setReviewingClaim(claim)}
                    className="w-full py-2 bg-slate-900 hover:bg-black text-white text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <Eye size={16} /> Review Submission
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Review Modal */}
      {reviewingClaim && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="text-xl font-bold text-slate-900">Proof Verification</h3>
              <button onClick={() => setReviewingClaim(null)} className="p-2 hover:bg-white rounded-lg text-slate-400"><X /></button>
            </div>
            <div className="flex-1 overflow-auto flex flex-col md:flex-row">
              <div className="md:w-1/2 p-6 bg-slate-100">
                <img src={reviewingClaim.proofImage} alt="Large Proof" className="w-full h-auto rounded-xl shadow-lg" />
              </div>
              <div className="md:w-1/2 p-8 space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Task Details</h4>
                  <p className="text-lg font-bold text-slate-900">{tasks.find(t => t.id === reviewingClaim.taskId)?.title}</p>
                  <p className="text-sm text-slate-600 mt-2">{tasks.find(t => t.id === reviewingClaim.taskId)?.instructions}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">User Context</h4>
                  <p className="text-sm font-semibold text-slate-900">{users.find(u => u.id === reviewingClaim.userId)?.email}</p>
                  <div className="flex gap-4 mt-2">
                    <div className="text-[10px] text-slate-500">Completed: <span className="font-bold text-emerald-600">{users.find(u => u.id === reviewingClaim.userId)?.stats.tasksCompleted}</span></div>
                    <div className="text-[10px] text-slate-500">Rejected: <span className="font-bold text-red-600">{users.find(u => u.id === reviewingClaim.userId)?.stats.tasksRejected}</span></div>
                  </div>
                </div>
                <div className="pt-4 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Rejection Reason (Required if rejecting)</label>
                    <select 
                      value={rejectionReason}
                      onChange={e => setRejectionReason(e.target.value)}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select a reason...</option>
                      <option value="Incorrect Screenshot">Incorrect Screenshot</option>
                      <option value="Incomplete Task">Incomplete Task</option>
                      <option value="Poor Quality Image">Poor Quality Image</option>
                      <option value="Fraudulent Activity">Fraudulent Activity</option>
                      <option value="Duplicate Submission">Duplicate Submission</option>
                    </select>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => handleReview('REJECTED')}
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-50 text-red-600 hover:bg-red-100 font-bold rounded-2xl transition-all"
                    >
                      <X size={18} /> Reject Proof
                    </button>
                    <button 
                      onClick={() => handleReview('APPROVED')}
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-emerald-600 text-white hover:bg-emerald-700 font-bold rounded-2xl shadow-lg shadow-emerald-100 transition-all"
                    >
                      <Check size={18} /> Approve & Pay
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProofs;
