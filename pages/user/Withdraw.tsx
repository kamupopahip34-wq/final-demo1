
import React, { useState } from 'react';
import { Send, Wallet, ShieldCheck, HelpCircle } from 'lucide-react';
import { User, Withdrawal, CurrencySettings } from '../../types';

interface WithdrawProps {
  user: User;
  setWithdrawals: React.Dispatch<React.SetStateAction<Withdrawal[]>>;
  withdrawals: Withdrawal[];
  currency: CurrencySettings;
}

const UserWithdraw: React.FC<WithdrawProps> = ({ user, setWithdrawals, withdrawals, currency }) => {
  const [amount, setAmount] = useState<string>((1 * currency.rate).toFixed(2));
  const [network, setNetwork] = useState<'BEP20' | 'TRC20'>('BEP20');
  const [address, setAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const localBalance = user.balance * currency.rate;
  const minWithdrawal = 1.00 * currency.rate;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const localVal = parseFloat(amount);
    const usdVal = localVal / currency.rate;
    
    if (localVal < minWithdrawal) {
      alert(`Minimum withdrawal is ${currency.symbol}${minWithdrawal.toFixed(2)}`);
      return;
    }
    if (usdVal > user.balance) {
      alert('Insufficient balance');
      return;
    }
    if (address.length < 10) {
      alert('Please enter a valid wallet address');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      const request: Withdrawal = {
        id: `wdr-${Date.now()}`,
        userId: user.id,
        amount: usdVal,
        network,
        address,
        status: 'PENDING',
        requestedAt: new Date().toISOString()
      };
      
      setWithdrawals(prev => [request, ...prev]);
      user.balance -= usdVal;
      setSubmitting(false);
      setAddress('');
      alert('Withdrawal request submitted successfully!');
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-600 p-6 rounded-[2rem] text-white flex justify-between items-center shadow-xl shadow-blue-200">
        <div>
          <p className="text-blue-100 text-[10px] font-bold uppercase mb-1">Local Balance ({user.country})</p>
          <h3 className="text-3xl font-black">{currency.symbol}{localBalance.toFixed(2)}</h3>
        </div>
        <div className="p-3 bg-white/20 rounded-2xl">
          <Wallet size={24} />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <label className="block text-sm font-bold text-slate-700">Withdrawal Network</label>
          <div className="grid grid-cols-2 gap-4">
            <button 
              type="button" 
              onClick={() => setNetwork('BEP20')}
              className={`py-4 rounded-2xl font-bold transition-all border-2 ${network === 'BEP20' ? 'bg-blue-50 border-blue-600 text-blue-600' : 'bg-white border-slate-100 text-slate-400'}`}
            >
              BEP20
            </button>
            <button 
              type="button" 
              onClick={() => setNetwork('TRC20')}
              className={`py-4 rounded-2xl font-bold transition-all border-2 ${network === 'TRC20' ? 'bg-blue-50 border-blue-600 text-blue-600' : 'bg-white border-slate-100 text-slate-400'}`}
            >
              TRC20
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Wallet Address</label>
          <input 
            type="text" 
            required
            value={address}
            onChange={e => setAddress(e.target.value)}
            className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 shadow-sm font-mono text-xs" 
            placeholder="0x... or TRX..."
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Amount ({currency.code})</label>
          <div className="relative">
            <span className="absolute left-6 top-1/2 -translate-y-1/2 font-bold text-slate-400">{currency.symbol}</span>
            <input 
              type="number" 
              step="0.01" 
              required
              value={amount}
              onChange={e => setAmount(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 shadow-sm font-bold" 
            />
          </div>
          <p className="mt-2 text-[10px] text-slate-400 font-bold uppercase text-center">
            Minimum: {currency.symbol}{minWithdrawal.toFixed(2)} ({currency.code})
          </p>
        </div>

        <button 
          type="submit" 
          disabled={submitting}
          className="w-full py-5 bg-slate-900 hover:bg-black text-white rounded-[1.5rem] font-black shadow-lg shadow-slate-200 transition-all flex items-center justify-center gap-3"
        >
          {submitting ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>Request Payout <Send size={20} /></>
          )}
        </button>
      </form>

      <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex gap-3">
        <ShieldCheck className="text-emerald-500 shrink-0" size={18} />
        <p className="text-[10px] text-emerald-700 font-medium leading-relaxed">System handles global conversion. Base currency is USD, you receive equivalent local value.</p>
      </div>
    </div>
  );
};

export default UserWithdraw;
