export type TransactionType = 'INCOME' | 'EXPENSE'

export type Category =
  | 'FOOD'
  | 'TRANSPORT'
  | 'ENTERTAINMENT'
  | 'UTILITIES'
  | 'RENT'
  | 'HEALTH'
  | 'SHOPPING'
  | 'SALARY'
  | 'FREELANCE'
  | 'OTHER'

export interface AuthUser {
  token: string
  userId: number
  email: string
  displayName: string
}

export interface Transaction {
  id: number
  type: TransactionType
  category: Category
  amount: number
  description: string
  date: string
}

export interface Budget {
  id: number
  category: Category
  limitAmount: number
  yearMonth: string
  spent: number
  remaining: number
  percentUsed: number
  status: 'OK' | 'WARN' | 'OVER'
}

export interface Dashboard {
  yearMonth: string
  totalIncome: number
  totalExpenses: number
  balance: number
  totalBudgeted: number
  totalSpentAgainstBudget: number
  remainingBudget: number
  budgets: Budget[]
  expensesByCategory: Record<string, number>
}

export const CATEGORIES: Category[] = [
  'FOOD',
  'TRANSPORT',
  'ENTERTAINMENT',
  'UTILITIES',
  'RENT',
  'HEALTH',
  'SHOPPING',
  'SALARY',
  'FREELANCE',
  'OTHER',
]

export function money(n: number | string | undefined): string {
  const value = Number(n ?? 0)
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
}

export function statusColor(status: string): string {
  if (status === 'OVER') return 'var(--over)'
  if (status === 'WARN') return 'var(--warn)'
  return 'var(--good)'
}
