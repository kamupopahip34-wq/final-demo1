
import React from 'react';
import { Bell, CheckCircle, XCircle, Info, Calendar } from 'lucide-react';
import { TaskClaim, Withdrawal } from '../types';

interface NotificationsProps {
  userId: string;
  claims: TaskClaim[];
  withdrawals: Withdrawal[];
}

const Notifications: React.FC<NotificationsProps> = ({ userId, claims, withdrawals }) => {
  const userClaims = claims.filter(c => c.userId === userId && c.status !== 'PENDING');
  const userWithdrawals = withdrawals.filter(w => w.userId === userId && w.status !== 'PENDING');

  const notifications = [
    ...userClaims.map(c => ({
      id: c.id,
      title: c.status === 'APPROVED' ? 'Task Approved!' : 'Task Rejected',
      message: c.status === 'APPROVED' ? 'Your proof was accepted and balance updated.' : `Reason: ${c.rejectionReason}`,
      type: c.status === 'APPROVED' ? 'SUCCESS' : 'ERROR',
      date: c.submittedAt
    })),
    ...userWithdrawals.map(w => ({
      id: w.id,
      title: w.status === 'APPROVED' ? 'Payout Sent' : 'Withdrawal Failed',
      message: w.status === 'APPROVED' ? 'Your funds are on the way to your wallet.' : 'The amount has been refunded to your balance.',
      type: w.status === 'APPROVED' ? 'SUCCESS' : 'ERROR',
      date: w.requestedAt
    }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <Bell size={20} className="text-blue-600" />
        <h2 className="text-xl font-bold text-slate-900">Activity Log</h2>
      </div>

      {notifications.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
          <Info size={32} strokeWidth={1.5} className="mb-4" />
          <p className="font-medium">No alerts for you right now.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notif, i) => (
            <div key={notif.id + i} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex gap-4 animate-in slide-in-from-right duration-300" style={{ animationDelay: `${i * 100}ms` }}>
              <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${notif.type === 'SUCCESS' ? 'bg-emerald-50 text-emerald-500' : 'bg-red-50 text-red-500'}`}>
                {notif.type === 'SUCCESS' ? <CheckCircle size={20} /> : <XCircle size={20} />}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-slate-900 text-sm">{notif.title}</h4>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1"><Calendar size={10} /> {new Date(notif.date).toLocaleDateString()}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{notif.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
