
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  User, Task, TaskClaim, Withdrawal, CurrencySettings, AppLog, UserRole, TaskStatus, ClaimStatus, WithdrawalStatus
} from './types';
import { MOCK_USERS, MOCK_TASKS, MOCK_CLAIMS, MOCK_WITHDRAWALS, INITIAL_CURRENCY, COUNTRIES } from './mockData';
import Login from './pages/Login';
import AdminLayout from './components/AdminLayout';
import UserLayout from './components/UserLayout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminTasks from './pages/admin/Tasks';
import AdminProofs from './pages/admin/Proofs';
import AdminUsers from './pages/admin/Users';
import AdminWithdrawals from './pages/admin/Withdrawals';
import UserTasks from './pages/user/Tasks';
import UserWallet from './pages/user/Wallet';
import UserWithdraw from './pages/user/Withdraw';
import Notifications from './components/Notifications';

const App: React.FC = () => {
  // Persistence
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('tep_users');
    return saved ? JSON.parse(saved) : MOCK_USERS;
  });
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tep_tasks');
    return saved ? JSON.parse(saved) : MOCK_TASKS;
  });
  const [claims, setClaims] = useState<TaskClaim[]>(() => {
    const saved = localStorage.getItem('tep_claims');
    return saved ? JSON.parse(saved) : MOCK_CLAIMS;
  });
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>(() => {
    const saved = localStorage.getItem('tep_withdrawals');
    return saved ? JSON.parse(saved) : MOCK_WITHDRAWALS;
  });
  const [currency, setCurrency] = useState<CurrencySettings>(() => {
    const saved = localStorage.getItem('tep_currency');
    return saved ? JSON.parse(saved) : INITIAL_CURRENCY;
  });
  const [logs, setLogs] = useState<AppLog[]>([]);
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  useEffect(() => {
    localStorage.setItem('tep_users', JSON.stringify(users));
    localStorage.setItem('tep_tasks', JSON.stringify(tasks));
    localStorage.setItem('tep_claims', JSON.stringify(claims));
    localStorage.setItem('tep_withdrawals', JSON.stringify(withdrawals));
    localStorage.setItem('tep_currency', JSON.stringify(currency));
  }, [users, tasks, claims, withdrawals, currency]);

  // Currency conversion logic based on user's country
  const userCurrency = useMemo(() => {
    if (!currentUser || currentUser.role === 'ADMIN') return currency;
    const countryData = COUNTRIES.find(c => c.name === currentUser.country);
    if (!countryData) return currency;
    return {
      symbol: countryData.symbol,
      code: countryData.code,
      rate: countryData.rate
    };
  }, [currentUser, currency]);

  const addLog = (action: string, performedBy: string, targetId?: string) => {
    const newLog: AppLog = {
      id: Math.random().toString(36).substr(2, 9),
      action,
      performedBy,
      targetId,
      timestamp: new Date().toISOString(),
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const handleLogin = (email: string, pass: string) => {
    if (email === 't6068422@gmail.com' && pass === 'Aass1122@') {
      const admin = users.find(u => u.email === email && u.role === 'ADMIN');
      if (admin) {
        setCurrentUser(admin);
        setActiveTab('dashboard');
        return;
      }
    }
    const user = users.find(u => u.email === email);
    if (user) {
      if (user.status === 'BLOCKED') {
        alert('Your account is blocked.');
        return;
      }
      setCurrentUser(user);
      setActiveTab('tasks');
    } else {
      alert('Invalid credentials');
    }
  };

  const handleRegister = (email: string, pass: string, country: string) => {
    const existing = users.find(u => u.email === email);
    if (existing) {
      alert('User already exists');
      return;
    }
    const newUser: User = {
      id: `u-${Date.now()}`,
      email,
      role: 'USER',
      balance: 0,
      status: 'ACTIVE',
      registeredAt: new Date().toISOString(),
      country,
      stats: {
        tasksCompleted: 0,
        tasksRejected: 0,
        totalEarnings: 0,
        totalWithdrawals: 0
      }
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    setActiveTab('tasks');
    addLog('User Registered', email, newUser.id);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} onRegister={handleRegister} />;
  }

  const isAdmin = currentUser.role === 'ADMIN';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {isAdmin ? (
        <AdminLayout 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          user={currentUser} 
          onLogout={handleLogout}
          pendingProofsCount={claims.filter(c => c.status === 'PENDING').length}
          pendingWithdrawalsCount={withdrawals.filter(w => w.status === 'PENDING').length}
        >
          {activeTab === 'dashboard' && (
            <AdminDashboard 
              users={users} 
              tasks={tasks} 
              claims={claims} 
              withdrawals={withdrawals} 
              currency={currency} 
            />
          )}
          {activeTab === 'tasks' && (
            <AdminTasks 
              tasks={tasks} 
              setTasks={setTasks} 
              currency={currency} 
              currentUser={currentUser}
              addLog={addLog}
            />
          )}
          {activeTab === 'proofs' && (
            <AdminProofs 
              claims={claims} 
              setClaims={setClaims} 
              tasks={tasks} 
              users={users} 
              setUsers={setUsers}
              currentUser={currentUser}
              addLog={addLog}
            />
          )}
          {activeTab === 'users' && (
            <AdminUsers 
              users={users} 
              setUsers={setUsers} 
              claims={claims} 
              withdrawals={withdrawals}
              addLog={addLog}
              currentUser={currentUser}
            />
          )}
          {activeTab === 'withdrawals' && (
            <AdminWithdrawals 
              withdrawals={withdrawals} 
              setWithdrawals={setWithdrawals} 
              users={users} 
              setUsers={setUsers}
              currency={currency}
              addLog={addLog}
              currentUser={currentUser}
            />
          )}
          {activeTab === 'settings' && (
            <div className="p-8 max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">Global Settings</h2>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <label className="block text-sm font-medium text-slate-700 mb-2">Base System Currency (USD)</label>
                <div className="flex gap-4">
                  <input 
                    type="text" 
                    value={currency.code} 
                    onChange={(e) => setCurrency(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                    className="flex-1 px-4 py-2 rounded-lg border border-slate-300 outline-none"
                    placeholder="USD"
                    readOnly
                  />
                  <input 
                    type="text" 
                    value={currency.symbol} 
                    className="w-20 px-4 py-2 rounded-lg border border-slate-300 outline-none"
                    placeholder="$"
                    readOnly
                  />
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  Note: Users see currency converted based on their registration country.
                </p>
                <button 
                  onClick={() => alert('Global settings saved!')}
                  className="mt-6 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}
        </AdminLayout>
      ) : (
        <UserLayout 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          user={currentUser} 
          onLogout={handleLogout}
          currency={userCurrency}
        >
          {activeTab === 'tasks' && (
            <UserTasks 
              tasks={tasks} 
              claims={claims} 
              setClaims={setClaims} 
              currentUser={currentUser}
              currency={userCurrency}
            />
          )}
          {activeTab === 'wallet' && (
            <UserWallet 
              user={currentUser} 
              claims={claims} 
              withdrawals={withdrawals} 
              currency={userCurrency}
            />
          )}
          {activeTab === 'withdraw' && (
            <UserWithdraw 
              user={currentUser} 
              setWithdrawals={setWithdrawals} 
              withdrawals={withdrawals}
              currency={userCurrency}
            />
          )}
          {activeTab === 'notifications' && <Notifications userId={currentUser.id} claims={claims} withdrawals={withdrawals} />}
        </UserLayout>
      )}
    </div>
  );
};

export default App;
