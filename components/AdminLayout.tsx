
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Eye, 
  Users, 
  Wallet, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  ChevronRight,
  Search,
  Maximize,
  Minimize
} from 'lucide-react';
import { User } from '../types';

interface AdminLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: User;
  onLogout: () => void;
  pendingProofsCount: number;
  pendingWithdrawalsCount: number;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ 
  children, activeTab, setActiveTab, user, onLogout, pendingProofsCount, pendingWithdrawalsCount 
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'proofs', label: 'Review Proofs', icon: Eye, count: pendingProofsCount },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'withdrawals', label: 'Withdrawals', icon: Wallet, count: pendingWithdrawalsCount },
    { id: 'settings', label: 'System', icon: Settings },
  ];

  return (
    <div className="flex h-screen overflow-hidden p-4 gap-4 perspective-3d">
      {/* Sidebar */}
      <aside className={`
        ${isSidebarOpen ? 'w-64' : 'w-20'} 
        transition-all duration-500 ease-in-out
        glass-dark text-white flex flex-col z-50 rounded-3xl overflow-hidden depth-shadow
        transform rotateY(2deg)
      `}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold shadow-lg shadow-blue-500/50">T</div>
          {isSidebarOpen && <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">TaskEarn Pro</span>}
        </div>

        <nav className="flex-1 px-3 space-y-2 mt-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`
                w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300
                ${activeTab === item.id 
                  ? 'bg-blue-600/90 text-white shadow-xl shadow-blue-600/30 translate-x-1 border border-white/20' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white hover:translate-x-1'}
              `}
            >
              <item.icon size={20} className={activeTab === item.id ? 'animate-pulse' : ''} />
              {isSidebarOpen && (
                <div className="flex-1 flex items-center justify-between">
                  <span className="font-medium text-sm">{item.label}</span>
                  {item.count !== undefined && item.count > 0 && (
                    <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full shadow-lg shadow-red-500/50">
                      {item.count}
                    </span>
                  )}
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-white/5">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-500/5 rounded-2xl transition-all"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-medium text-sm">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden glass-card rounded-3xl depth-shadow">
        {/* Header */}
        <header className="h-16 bg-white/30 border-b border-white/20 flex items-center justify-between px-8 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-white/50 rounded-xl text-slate-700 transition-colors"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-600">
              <span className="font-semibold text-slate-400 uppercase tracking-widest text-[10px]">Portal</span>
              <ChevronRight size={14} className="text-slate-300" />
              <span className="font-bold text-slate-800 capitalize">{activeTab}</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-slate-900/5 rounded-xl p-1 border border-white/50">
              <button onClick={() => setZoomLevel(Math.max(0.7, zoomLevel - 0.1))} className="p-1 hover:bg-white rounded-lg transition-colors"><Minimize size={14} /></button>
              <span className="text-[10px] font-bold px-1 tabular-nums">{Math.round(zoomLevel * 100)}%</span>
              <button onClick={() => setZoomLevel(Math.min(1.3, zoomLevel + 0.1))} className="p-1 hover:bg-white rounded-lg transition-colors"><Maximize size={14} /></button>
            </div>
            
            <div className="flex items-center gap-3 bg-white/40 p-1 pr-4 rounded-2xl border border-white/50">
              <div className="w-10 h-10 rounded-xl bg-slate-200 border border-white shadow-sm overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} alt="Avatar" />
              </div>
              <div className="text-left hidden md:block">
                <p className="text-xs font-bold text-slate-900 leading-none">{user.email.split('@')[0]}</p>
                <p className="text-[9px] text-blue-600 uppercase tracking-wider font-black mt-1">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-auto p-8" style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top left' }}>
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
