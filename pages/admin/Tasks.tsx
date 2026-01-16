
import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Trash2, Eye, Pause, Play, Edit2, X } from 'lucide-react';
import { Task, CurrencySettings, User, TaskStatus } from '../../types';

interface TasksProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  currency: CurrencySettings;
  currentUser: User;
  addLog: (action: string, performedBy: string, targetId?: string) => void;
}

const AdminTasks: React.FC<TasksProps> = ({ tasks, setTasks, currency, currentUser, addLog }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    reward: 0.1,
    quantity: 10,
    instructions: ''
  });

  const openCreateModal = () => {
    setEditingTask(null);
    setFormData({ title: '', description: '', reward: 0.1, quantity: 10, instructions: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description,
      reward: task.reward,
      quantity: task.quantity,
      instructions: task.instructions
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTask) {
      // Update existing
      setTasks(prev => prev.map(t => t.id === editingTask.id ? { ...t, ...formData } : t));
      addLog(`Updated task: ${formData.title}`, currentUser.email, editingTask.id);
    } else {
      // Create new
      const task: Task = {
        id: `task-${Date.now()}`,
        ...formData,
        claimedCount: 0,
        status: 'PUBLISHED',
        createdAt: new Date().toISOString()
      };
      setTasks(prev => [task, ...prev]);
      addLog(`Created new task: ${task.title}`, currentUser.email, task.id);
    }
    setIsModalOpen(false);
  };

  const handleBulkStatusChange = (newStatus: TaskStatus) => {
    setTasks(prev => prev.map(t => selectedTasks.includes(t.id) ? { ...t, status: newStatus } : t));
    addLog(`Bulk changed ${selectedTasks.length} tasks to ${newStatus}`, currentUser.email);
    setSelectedTasks([]);
  };

  const toggleSelect = (id: string) => {
    setSelectedTasks(prev => prev.includes(id) ? prev.filter(tid => tid !== id) : [...prev, id]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Task Management</h1>
          <p className="text-slate-500">Create, edit and manage earning opportunities.</p>
        </div>
        <button 
          onClick={openCreateModal}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-all"
        >
          <Plus size={18} /> New Task
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input type="text" placeholder="Search tasks..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>

        {selectedTasks.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-600 px-3 py-1 bg-blue-50 rounded-full">{selectedTasks.length} selected</span>
            <button onClick={() => handleBulkStatusChange('PUBLISHED')} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg" title="Publish"><Play size={18} /></button>
            <button onClick={() => handleBulkStatusChange('HOLD')} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg" title="Hold"><Pause size={18} /></button>
            <button onClick={() => handleBulkStatusChange('DELETED')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg" title="Delete"><Trash2 size={18} /></button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left min-w-[700px]">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">
                <input 
                  type="checkbox" 
                  onChange={(e) => setSelectedTasks(e.target.checked ? tasks.map(t => t.id) : [])}
                  checked={selectedTasks.length === tasks.length && tasks.length > 0}
                  className="rounded border-slate-300"
                />
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Task Title</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Reward (Base)</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {tasks.filter(t => t.status !== 'DELETED').map((task) => (
              <tr key={task.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <input 
                    type="checkbox" 
                    checked={selectedTasks.includes(task.id)}
                    onChange={() => toggleSelect(task.id)}
                    className="rounded border-slate-300"
                  />
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="font-semibold text-slate-900">{task.title}</p>
                    <p className="text-[10px] text-slate-500 truncate max-w-xs">{task.description}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="font-bold text-blue-600">{currency.symbol}{task.reward.toFixed(2)}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${task.status === 'PUBLISHED' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                    {task.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button 
                      onClick={() => openEditModal(task)}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit Task"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => {
                        setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: 'DELETED' } : t));
                        addLog(`Deleted task: ${task.title}`, currentUser.email, task.id);
                      }}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-8 py-6 border-b border-slate-200 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">{editingTask ? 'Edit Task' : 'Create New Task'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Task Title</label>
                  <input 
                    required 
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    type="text" 
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                  <textarea 
                    required
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
                    rows={2} 
                  ></textarea>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Reward (USD)</label>
                  <input 
                    required
                    value={formData.reward}
                    onChange={e => setFormData({...formData, reward: parseFloat(e.target.value) || 0})}
                    type="number" 
                    step="0.01" 
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Total Quantity</label>
                  <input 
                    required
                    value={formData.quantity}
                    onChange={e => setFormData({...formData, quantity: parseInt(e.target.value) || 0})}
                    type="number" 
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Instructions</label>
                  <textarea 
                    required
                    value={formData.instructions}
                    onChange={e => setFormData({...formData, instructions: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
                    rows={2} 
                  ></textarea>
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg">
                  {editingTask ? 'Update Task' : 'Publish Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTasks;
