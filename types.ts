
export type UserRole = 'ADMIN' | 'USER';
export type TaskStatus = 'PUBLISHED' | 'HOLD' | 'DELETED';
export type ClaimStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type WithdrawalStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type NetworkType = 'BEP20' | 'TRC20';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  balance: number;
  status: 'ACTIVE' | 'BLOCKED';
  registeredAt: string;
  country?: string;
  stats: {
    tasksCompleted: number;
    tasksRejected: number;
    totalEarnings: number;
    totalWithdrawals: number;
  };
}

export interface Task {
  id: string;
  title: string;
  description: string;
  reward: number; // Base reward in USD
  quantity: number;
  claimedCount: number;
  instructions: string;
  status: TaskStatus;
  createdAt: string;
}

export interface TaskClaim {
  id: string;
  taskId: string;
  userId: string;
  status: ClaimStatus;
  proofImage?: string;
  rejectionReason?: string;
  adminNote?: string;
  submittedAt: string;
}

export interface Withdrawal {
  id: string;
  userId: string;
  amount: number;
  network: NetworkType;
  address: string;
  status: WithdrawalStatus;
  requestedAt: string;
}

export interface AppLog {
  id: string;
  action: string;
  performedBy: string;
  targetId?: string;
  timestamp: string;
}

export interface CurrencySettings {
  symbol: string;
  code: string;
  rate: number; // Rate relative to USD
}
