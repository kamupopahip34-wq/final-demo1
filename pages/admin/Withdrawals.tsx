
import React, { useState } from 'react';
import { Search, Filter, Wallet, ExternalLink, CheckCircle, XCircle } from 'lucide-react';
import { Withdrawal, User, CurrencySettings } from '../../types';

interface WithdrawalsProps {
  withdrawals: Withdrawal[];
  setWithdrawals: React.Dispatch<React.SetStateAction<Withdrawal[]>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  currency: CurrencySettings;
  currentUser: User;
  addLog: (action: string, performedBy: string, targetId?: string) => void;
}

const AdminWithdrawals: React.FC<WithdrawalsProps> = ({ withdrawals, setWithdrawals, users, setUsers, currency, currentUser, addLog }) => {
  const [filter, setFilter] = useState<string>('ALL');

  const handleAction = (id: string, action: 'APPROVED' | 'REJECTED') => {
    const withdrawal = withdrawals.find(w => w.id === id);
    if (!withdrawal) return;

    setWithdrawals(prev => prev.map(w => w.id === id ? { ...w, status: action } : w));
    
    if (action === 'REJECTED') {
      // Refund user balance
      setUsers(prev => prev.map(u => u.id === withdrawal.userId ? { ...u, balance: u.balance + withdrawal.amount } : u));
    } else {
      // Update withdrawal stats
      setUsers(prev => prev.map(u => u.id === withdrawal.userId ? { 
        ...u, 
        stats: { ...u.stats, totalWithdrawals: u.stats.totalWithdrawals + withdrawal.amount } 
      } : u));
    }

    addLog(`${action} withdrawal request: ${id}`, currentUser.email, id);
  };

  const filtered = filter === 'ALL' ? withdrawals : withdrawals.filter(w => w.status === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Withdrawal Requests</h1>
        <p className="text-slate-500">Manage user payouts and wallet confirmations.</p>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <button 
          onClick={() => setFilter('ALL')} 
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filter === 'ALL' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
        >
          All
        </button>
        <button 
          onClick={() => setFilter('PENDING')} 
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filter === 'PENDING' ? 'bg-amber-500 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
        >
          Pending
        </button>
        <button 
          onClick={() => setFilter('APPROVED')} 
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filter === 'APPROVED' ? 'bg-emerald-500 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
        >
          Approved
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left min-w-[800px]">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">User</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Amount</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Network</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Wallet Address</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filtered.map((w) => {
              const user = users.find(u => u.id === w.userId);
              return (
                <tr key={w.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{user?.email}</td>
                  <td className="px-6 py-4 font-bold text-slate-900">{currency.symbol}{w.amount.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className="bg-slate-100 px-2 py-1 rounded text-[10px] font-bold text-slate-600">{w.network}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
                      {w.address}
                      <ExternalLink size={12} className="cursor-pointer hover:text-blue-500" />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[10px] text-slate-500">
                    {new Date(w.requestedAt).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`
                      px-2 py-1 rounded-full text-[10px] font-bold uppercase
                      ${w.status === 'PENDING' ? 'bg-amber-50 text-amber-600' : w.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}
                    `}>
                      {w.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {w.status === 'PENDING' && (
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleAction(w.id, 'REJECTED')}
                          className="p-1.5 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-lg"
                        >
                          <XCircle size={18} />
                        </button>
                        <button 
                          onClick={() => handleAction(w.id, 'APPROVED')}
                          className="p-1.5 text-emerald-400 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg"
                        >
                          <CheckCircle size={18} />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminWithdrawals;
