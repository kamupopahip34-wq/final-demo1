
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area,
  LineChart, Line
} from 'recharts';
import { Users, CheckSquare, Wallet, MousePointer2, TrendingUp, AlertCircle } from 'lucide-react';
import { User, Task, TaskClaim, Withdrawal, CurrencySettings } from '../../types';

interface DashboardProps {
  users: User[];
  tasks: Task[];
  claims: TaskClaim[];
  withdrawals: Withdrawal[];
  currency: CurrencySettings;
}

const AdminDashboard: React.FC<DashboardProps> = ({ users, tasks, claims, withdrawals, currency }) => {
  const totalEarnings = users.reduce((acc, u) => acc + u.stats.totalEarnings, 0);
  const totalPayouts = withdrawals.filter(w => w.status === 'APPROVED').reduce((acc, w) => acc + w.amount, 0);
  const pendingClaims = claims.filter(c => c.status === 'PENDING').length;
  const pendingWithdrawals = withdrawals.filter(w => w.status === 'PENDING').length;

  const stats = [
    { label: 'Total Users', value: users.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-500/10' },
    { label: 'Published Tasks', value: tasks.filter(t => t.status === 'PUBLISHED').length, icon: CheckSquare, color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
    { label: 'Pending Proofs', value: pendingClaims, icon: MousePointer2, color: 'text-amber-600', bg: 'bg-amber-500/10' },
    { label: 'Pending Withdraws', value: pendingWithdrawals, icon: Wallet, color: 'text-purple-600', bg: 'bg-purple-500/10' },
  ];

  const trendData = [
    { name: 'Mon', users: 12, tasks: 45 },
    { name: 'Tue', users: 18, tasks: 52 },
    { name: 'Wed', users: 15, tasks: 38 },
    { name: 'Thu', users: 22, tasks: 65 },
    { name: 'Fri', users: 30, tasks: 48 },
    { name: 'Sat', users: 35, tasks: 72 },
    { name: 'Sun', users: 28, tasks: 55 },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Enterprise Overview</h1>
          <p className="text-slate-500 font-medium">Monitoring platform health and ecosystem velocity.</p>
        </div>
        <div className="bg-white/50 backdrop-blur-md px-4 py-2 rounded-2xl border border-white shadow-sm flex items-center gap-3">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
          <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">System Live</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-white shadow-xl shadow-slate-200/50 hover:translate-y-[-10px] hover:rotate-[1deg] transition-all duration-500 group relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-24 h-24 ${stat.bg} rounded-bl-full translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-700`}></div>
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color} shadow-inner`}>
                <stat.icon size={28} />
              </div>
              <div className="flex flex-col items-end">
                <TrendingUp size={16} className="text-emerald-500" />
                <span className="text-[10px] font-bold text-emerald-500">+12%</span>
              </div>
            </div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest relative z-10">{stat.label}</p>
            <p className="text-3xl font-black text-slate-900 mt-1 relative z-10">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] border border-white shadow-2xl shadow-slate-200/40 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Users size={120} />
          </div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-slate-900">User Growth</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Velocity Index</p>
            </div>
            <select className="text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 outline-none appearance-none hover:bg-slate-100 transition-colors">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', padding: '12px' }} 
                  itemStyle={{ fontWeight: 800, fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="users" stroke="#3b82f6" fillOpacity={1} fill="url(#colorUsers)" strokeWidth={4} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-white shadow-2xl shadow-slate-200/40">
          <div className="flex items-center justify-between mb-8">
             <div>
              <h3 className="text-xl font-black text-slate-900">Task Performance</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Completion Stats</p>
            </div>
            <div className="flex gap-2">
               <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
               <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            </div>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="tasks" fill="#10b981" radius={[8, 8, 8, 8]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 rounded-[3rem] p-10 text-white flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden depth-shadow">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-black tracking-tight">Capital Flows</h2>
          <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-xs mt-2">Platform Treasury Summary</p>
        </div>
        <div className="flex flex-wrap gap-8 lg:gap-16 text-center relative z-10 w-full lg:w-auto justify-center">
          <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm min-w-[140px]">
            <p className="text-slate-400 text-[10px] font-black uppercase mb-3">Gross Revenue</p>
            <p className="text-3xl font-black tabular-nums">{currency.symbol}{totalEarnings.toFixed(2)}</p>
          </div>
          <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm min-w-[140px]">
            <p className="text-emerald-400/70 text-[10px] font-black uppercase mb-3">Total Payouts</p>
            <p className="text-3xl font-black text-emerald-400 tabular-nums">{currency.symbol}{totalPayouts.toFixed(2)}</p>
          </div>
          <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm min-w-[140px]">
            <p className="text-amber-400/70 text-[10px] font-black uppercase mb-3">Net Liability</p>
            <p className="text-3xl font-black text-amber-400 tabular-nums">{currency.symbol}{(totalEarnings - totalPayouts).toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
