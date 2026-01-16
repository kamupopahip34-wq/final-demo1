
import React, { useState } from 'react';
import { Search, Shield, Ban, CheckCircle, MoreHorizontal, User as UserIcon, AlertCircle } from 'lucide-react';
import { User, TaskClaim, Withdrawal } from '../../types';

interface UsersProps {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  claims: TaskClaim[];
  withdrawals: Withdrawal[];
  currentUser: User;
  addLog: (action: string, performedBy: string, targetId?: string) => void;
}

const AdminUsers: React.FC<UsersProps> = ({ users, setUsers, claims, withdrawals, currentUser, addLog }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  const filteredUsers = users.filter(u => u.email.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleBulkStatus = (status: 'ACTIVE' | 'BLOCKED') => {
    setUsers(prev => prev.map(u => selectedUsers.includes(u.id) ? { ...u, status } : u));
    addLog(`Bulk changed ${selectedUsers.length} users to ${status}`, currentUser.email);
    setSelectedUsers([]);
  };

  const getRiskLevel = (user: User) => {
    const rejectionRate = user.stats.tasksCompleted === 0 ? 0 : user.stats.tasksRejected / (user.stats.tasksCompleted + user.stats.tasksRejected);
    if (rejectionRate > 0.5) return { label: 'High', color: 'text-red-600 bg-red-50' };
    if (rejectionRate > 0.2) return { label: 'Medium', color: 'text-amber-600 bg-amber-50' };
    return { label: 'Low', color: 'text-emerald-600 bg-emerald-50' };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
          <p className="text-slate-500">Monitor activity and enforce platform security.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search by email..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>

        {selectedUsers.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-600 px-3 py-1 bg-blue-50 rounded-full">{selectedUsers.length} selected</span>
            <button onClick={() => handleBulkStatus('ACTIVE')} className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-emerald-600 hover:bg-emerald-50 rounded-lg"><CheckCircle size={14} /> Unblock</button>
            <button onClick={() => handleBulkStatus('BLOCKED')} className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg"><Ban size={14} /> Block</button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left min-w-[800px]">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">
                <input 
                  type="checkbox" 
                  onChange={(e) => setSelectedUsers(e.target.checked ? users.map(u => u.id) : [])}
                  checked={selectedUsers.length === users.length && users.length > 0}
                  className="rounded border-slate-300"
                />
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">User</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Balance</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Activity</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Risk Level</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredUsers.map((user) => {
              const risk = getRiskLevel(user);
              return (
                <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <input 
                      type="checkbox" 
                      checked={selectedUsers.includes(user.id)}
                      onChange={() => setSelectedUsers(prev => prev.includes(user.id) ? prev.filter(uid => uid !== user.id) : [...prev, user.id])}
                      className="rounded border-slate-300"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                        <UserIcon size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{user.email}</p>
                        <p className="text-[10px] text-slate-500">Joined {new Date(user.registeredAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900">${user.balance.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <div className="text-[10px]">
                      <div className="text-emerald-600 font-bold">✓ {user.stats.tasksCompleted} Done</div>
                      <div className="text-red-500 font-bold">✗ {user.stats.tasksRejected} Rejected</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${risk.color}`}>
                      {risk.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`
                      px-2 py-1 rounded-full text-[10px] font-bold uppercase
                      ${user.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}
                    `}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg">
                      <MoreHorizontal size={18} />
                    </button>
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

export default AdminUsers;
