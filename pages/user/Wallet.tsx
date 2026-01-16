
import React from 'react';
import { ArrowUpRight, ArrowDownLeft, TrendingUp, History } from 'lucide-react';
import { User, TaskClaim, Withdrawal, CurrencySettings } from '../../types';

interface WalletProps {
  user: User;
  claims: TaskClaim[];
  withdrawals: Withdrawal[];
  currency: CurrencySettings;
}

const UserWallet: React.FC<WalletProps> = ({ user, claims, withdrawals, currency }) => {
  const userClaims = claims.filter(c => c.userId === user.id);
  const userWithdrawals = withdrawals.filter(w => w.userId === user.id);

  // Convert USD values to user's local currency
  const localBalance = user.balance * currency.rate;
  const localEarnings = user.stats.totalEarnings * currency.rate;
  const localWithdrawals = user.stats.totalWithdrawals * currency.rate;

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl shadow-slate-200">
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Total Earnings</p>
        <h2 className="text-4xl font-black mb-6">{currency.symbol}{localEarnings.toFixed(2)}</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 p-4 rounded-2xl">
            <p className="text-[10px] text-slate-400 font-bold uppercase">Local Balance</p>
            <p className="text-lg font-bold">{currency.symbol}{localBalance.toFixed(2)}</p>
          </div>
          <div className="bg-white/10 p-4 rounded-2xl">
            <p className="text-[10px] text-slate-400 font-bold uppercase">Paid Out</p>
            <p className="text-lg font-bold">{currency.symbol}{localWithdrawals.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <History size={18} className="text-slate-400" />
          <h3 className="font-bold text-slate-900">Transaction History</h3>
        </div>
        
        <div className="space-y-3">
          {userWithdrawals.map(w => (
            <div key={w.id} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-500">
                  <ArrowUpRight size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Withdrawal ({w.network})</p>
                  <p className="text-[10px] text-slate-500">{new Date(w.requestedAt).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-red-600">-{currency.symbol}{(w.amount * currency.rate).toFixed(2)}</p>
                <p className={`text-[10px] font-bold uppercase ${w.status === 'PENDING' ? 'text-amber-500' : w.status === 'APPROVED' ? 'text-emerald-500' : 'text-slate-400'}`}>
                  {w.status}
                </p>
              </div>
            </div>
          ))}

          {userClaims.filter(c => c.status === 'APPROVED').map(c => (
            <div key={c.id} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500">
                  <ArrowDownLeft size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Task Reward</p>
                  <p className="text-[10px] text-slate-500">{new Date(c.submittedAt).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-emerald-600">Success</p>
                <p className="text-[10px] font-bold text-emerald-500 uppercase">Paid</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserWallet;
