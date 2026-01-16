
import React from 'react';
import { Home, Wallet, Send, Bell, User as UserIcon, LogOut } from 'lucide-react';
import { User, CurrencySettings } from '../types';

interface UserLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: User;
  onLogout: () => void;
  currency: CurrencySettings;
}

const UserLayout: React.FC<UserLayoutProps> = ({ children, activeTab, setActiveTab, user, onLogout, currency }) => {
  const tabs = [
    { id: 'tasks', label: 'Tasks', icon: Home },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'withdraw', label: 'Withdraw', icon: Send },
    { id: 'notifications', label: 'Alerts', icon: Bell },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-transparent max-w-lg mx-auto relative overflow-hidden p-2 sm:p-4">
      {/* Background decoration with 3D gradient */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 rounded-b-[4rem] z-0 shadow-2xl overflow-hidden">
        <div className="absolute top-[-50px] left-[-50px] w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-20px] right-[-20px] w-64 h-64 bg-pink-500/20 rounded-full blur-3xl"></div>
      </div>
      
      {/* Top Header Glass */}
      <header className="relative z-10 p-6 flex items-center justify-between text-white mt-4 glass-dark rounded-[2.5rem] border border-white/20 mx-2 shadow-2xl">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center overflow-hidden">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} alt="User" />
           </div>
           <div>
            <h1 className="text-lg font-black tracking-tight leading-none">Hey, {user.email.split('@')[0]}!</h1>
            <p className="text-blue-200 text-[10px] font-bold uppercase tracking-widest mt-1.5 opacity-80">Prime Member</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-2xl font-black text-white">{currency.symbol}{(user.balance * currency.rate).toFixed(2)}</p>
          </div>
          <button onClick={onLogout} className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all border border-white/10 shadow-lg active:scale-95">
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 px-4 pt-8 pb-32 overflow-auto">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {children}
        </div>
      </main>

      {/* Floating Bottom Nav with 3D Glass Effect */}
      <nav className="fixed bottom-6 left-6 right-6 max-w-[calc(512px-3rem)] mx-auto glass-card border border-white/30 px-6 py-4 flex justify-between items-center z-50 rounded-[2.5rem] shadow-2xl transform hover:scale-[1.02] transition-transform duration-300">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 group relative`}
          >
            <div className={`
              p-3 rounded-2xl transition-all duration-500 relative
              ${activeTab === tab.id 
                ? 'bg-blue-600 text-white scale-110 shadow-[0_8px_20px_rgba(37,99,235,0.4)] translate-y-[-8px]' 
                : 'text-slate-500 hover:text-blue-500 hover:translate-y-[-4px]'}
            `}>
              <tab.icon size={22} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
              {activeTab === tab.id && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full"></span>
              )}
            </div>
            <span className={`text-[9px] font-black uppercase tracking-widest ${activeTab === tab.id ? 'text-blue-600 opacity-100' : 'text-slate-400 opacity-0'} transition-opacity`}>
              {tab.label}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default UserLayout;
