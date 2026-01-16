
import { User, Task, TaskClaim, Withdrawal, CurrencySettings, AppLog } from './types';

export const COUNTRIES = [
  { name: 'United States', code: 'USD', symbol: '$', rate: 1 },
  { name: 'United Kingdom', code: 'GBP', symbol: '£', rate: 0.79 },
  { name: 'European Union', code: 'EUR', symbol: '€', rate: 0.92 },
  { name: 'India', code: 'INR', symbol: '₹', rate: 83.35 },
  { name: 'Nigeria', code: 'NGN', symbol: '₦', rate: 1450.00 },
  { name: 'Pakistan', code: 'PKR', symbol: '₨', rate: 278.50 },
  { name: 'Bangladesh', code: 'BDT', symbol: '৳', rate: 117.20 },
  { name: 'Brazil', code: 'BRL', symbol: 'R$', rate: 5.15 },
];

export const INITIAL_CURRENCY: CurrencySettings = {
  symbol: '$',
  code: 'USD',
  rate: 1
};

export const INITIAL_ADMIN: User = {
  id: 'admin-1',
  email: 't6068422@gmail.com',
  role: 'ADMIN',
  balance: 0,
  status: 'ACTIVE',
  registeredAt: new Date().toISOString(),
  country: 'United States',
  stats: {
    tasksCompleted: 0,
    tasksRejected: 0,
    totalEarnings: 0,
    totalWithdrawals: 0
  }
};

export const MOCK_USERS: User[] = [
  INITIAL_ADMIN,
  {
    id: 'user-1',
    email: 'user@example.com',
    role: 'USER',
    balance: 15.50,
    status: 'ACTIVE',
    registeredAt: '2023-10-01T12:00:00Z',
    country: 'United States',
    stats: {
      tasksCompleted: 12,
      tasksRejected: 2,
      totalEarnings: 25.50,
      totalWithdrawals: 10.00
    }
  }
];

export const MOCK_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Subscribe to YouTube Channel',
    description: 'Go to our official channel and hit the subscribe button.',
    reward: 0.50,
    quantity: 100,
    claimedCount: 45,
    instructions: 'Upload a screenshot showing the subscribed status.',
    status: 'PUBLISHED',
    createdAt: '2023-12-01T10:00:00Z'
  }
];

export const MOCK_CLAIMS: TaskClaim[] = [
  {
    id: 'claim-1',
    taskId: 'task-1',
    userId: 'user-1',
    status: 'PENDING',
    proofImage: 'https://picsum.photos/400/600?random=1',
    submittedAt: new Date().toISOString()
  }
];

export const MOCK_WITHDRAWALS: Withdrawal[] = [
  {
    id: 'w-1',
    userId: 'user-1',
    amount: 10.00,
    network: 'BEP20',
    address: '0x1234...5678',
    status: 'APPROVED',
    requestedAt: '2023-11-20T14:00:00Z'
  }
];
