
import React, { useState } from 'react';
// Added X to imports to resolve the missing name error
import { Send, Image as ImageIcon, CheckCircle, ChevronRight, AlertCircle, Camera, X } from 'lucide-react';
import { Task, TaskClaim, User, CurrencySettings } from '../../types';

interface UserTasksProps {
  tasks: Task[];
  claims: TaskClaim[];
  setClaims: React.Dispatch<React.SetStateAction<TaskClaim[]>>;
  currentUser: User;
  currency: CurrencySettings;
}

const UserTasks: React.FC<UserTasksProps> = ({ tasks, claims, setClaims, currentUser, currency }) => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleUploadProof = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedTask || !e.target.files?.[0]) return;
    
    setUploading(true);
    setTimeout(() => {
      const newClaim: TaskClaim = {
        id: `cl-${Date.now()}`,
        taskId: selectedTask.id,
        userId: currentUser.id,
        status: 'PENDING',
        proofImage: URL.createObjectURL(e.target.files![0]),
        submittedAt: new Date().toISOString()
      };
      setClaims(prev => [...prev, newClaim]);
      setUploading(false);
      setSelectedTask(null);
    }, 1500);
  };

  const getTaskStatus = (taskId: string) => {
    return claims.find(c => c.taskId === taskId && c.userId === currentUser.id);
  };

  const publishedTasks = tasks.filter(t => t.status === 'PUBLISHED');

  return (
    <div className="space-y-8 pb-12">
      <div className="glass-card p-6 rounded-[2.5rem] shadow-2xl flex items-center justify-between border-white/50 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full translate-x-10 -translate-y-10"></div>
        <div className="relative z-10">
          <h2 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-1">Available Bounty</h2>
          <p className="text-2xl font-black text-slate-900">{publishedTasks.length} New Tasks</p>
        </div>
        <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-500/30 transform group-hover:rotate-12 transition-transform">
          <Send size={24} />
        </div>
      </div>

      <div className="space-y-6">
        {publishedTasks.map((task, idx) => {
          const userClaim = getTaskStatus(task.id);
          const localReward = task.reward * currency.rate;
          
          return (
            <div 
              key={task.id} 
              className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col gap-5 hover:translate-y-[-8px] transition-all duration-500 hover:shadow-2xl active:scale-[0.98] group relative overflow-hidden"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-slate-50 rounded-bl-full opacity-50 group-hover:bg-blue-50 transition-colors"></div>
              
              <div className="flex items-start justify-between relative z-10">
                <div className="flex-1">
                  <h3 className="font-black text-slate-900 text-lg leading-tight tracking-tight group-hover:text-blue-600 transition-colors">{task.title}</h3>
                  <div className="flex items-center gap-2 mt-2">
                     <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Now</p>
                  </div>
                </div>
                <div className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-2xl text-sm font-black shadow-inner">
                  {currency.symbol}{localReward.toFixed(2)}
                </div>
              </div>

              <p className="text-xs font-medium text-slate-500 line-clamp-2 leading-relaxed opacity-80">{task.description}</p>

              {userClaim ? (
                <div className={`
                  flex items-center gap-2 py-4 px-6 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest justify-center shadow-inner
                  ${userClaim.status === 'PENDING' ? 'bg-amber-50 text-amber-600' : userClaim.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}
                `}>
                  {userClaim.status === 'PENDING' && (
                    <><div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div> Processing Submission</>
                  )}
                  {userClaim.status === 'APPROVED' && 'Verified Complete ✓'}
                  {userClaim.status === 'REJECTED' && `Declined: ${userClaim.rejectionReason}`}
                </div>
              ) : (
                <button 
                  onClick={() => setSelectedTask(task)}
                  className="w-full py-4 bg-slate-900 text-white rounded-[1.5rem] text-xs font-black uppercase tracking-[0.15em] flex items-center justify-center gap-2 hover:bg-blue-600 shadow-xl shadow-slate-200 hover:shadow-blue-200 transition-all duration-300"
                >
                  Start Mission <ChevronRight size={18} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* 3D Elevated Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xl z-[100] flex flex-col justify-end p-2">
          <div className="bg-white rounded-[3.5rem] p-10 space-y-8 animate-in slide-in-from-bottom-10 duration-500 shadow-[0_-20px_60px_rgba(0,0,0,0.3)] border-t border-white/20">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{selectedTask.title}</h3>
                <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-2">Mission Parameters</p>
              </div>
              <button onClick={() => setSelectedTask(null)} className="p-4 bg-slate-100 rounded-full text-slate-400 hover:bg-slate-200 transition-colors active:scale-90">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50/50 p-6 rounded-[2rem] border border-blue-100 shadow-inner">
                <p className="font-black text-blue-600 text-[10px] uppercase tracking-widest mb-3">Target Instructions:</p>
                <p className="text-sm font-semibold text-slate-700 leading-relaxed italic">"{selectedTask.instructions}"</p>
              </div>
              
              <div className="flex gap-4">
                 <div className="flex-1 bg-slate-50 p-6 rounded-[2rem] border border-slate-100 flex flex-col items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Payout</span>
                    <span className="text-xl font-black text-emerald-600">{currency.symbol}{(selectedTask.reward * currency.rate).toFixed(2)}</span>
                 </div>
                 <div className="flex-1 bg-slate-50 p-6 rounded-[2rem] border border-slate-100 flex flex-col items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Slot</span>
                    <span className="text-xl font-black text-blue-600">#{Math.floor(Math.random()*999)}</span>
                 </div>
              </div>
            </div>

            <div className="pt-2">
              <label className="block w-full text-center">
                <div className="w-full py-8 border-4 border-dashed border-slate-100 rounded-[2.5rem] flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-slate-50 transition-all hover:border-blue-200 group active:scale-95 shadow-inner">
                  {uploading ? (
                    <div className="flex flex-col items-center gap-4">
                       <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                       <span className="text-xs font-black uppercase text-blue-600 animate-pulse">Encoding Proof...</span>
                    </div>
                  ) : (
                    <>
                      <div className="w-16 h-16 bg-blue-100 rounded-3xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform shadow-lg shadow-blue-100">
                        <Camera size={32} strokeWidth={2.5} />
                      </div>
                      <span className="text-sm font-black text-slate-900 tracking-tight">Submit Evidence</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Digital Snapshot • Max 5MB</span>
                    </>
                  )}
                </div>
                <input type="file" accept="image/*" className="hidden" onChange={handleUploadProof} disabled={uploading} />
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserTasks;
