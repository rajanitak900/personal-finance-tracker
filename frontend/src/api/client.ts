import axios from 'axios'
import type { AuthUser, Budget, Dashboard, Transaction, TransactionType, Category } from './types'

const api = axios.create({
  baseURL: '/api',
})

api.interceptors.request.use((config) => {
  const raw = localStorage.getItem('finance_auth')
  if (raw) {
    const auth = JSON.parse(raw) as AuthUser
    config.headers.Authorization = `Bearer ${auth.token}`
  }
  return config
})

export async function login(email: string, password: string): Promise<AuthUser> {
  const { data } = await api.post<AuthUser>('/auth/login', { email, password })
  return data
}

export async function register(
  email: string,
  password: string,
  displayName: string,
): Promise<AuthUser> {
  const { data } = await api.post<AuthUser>('/auth/register', { email, password, displayName })
  return data
}

export async function fetchTransactions(params: {
  q?: string
  category?: Category | ''
  type?: TransactionType | ''
  from?: string
  to?: string
}): Promise<Transaction[]> {
  const { data } = await api.get<Transaction[]>('/transactions', { params })
  return data
}

export async function createTransaction(payload: Omit<Transaction, 'id'>): Promise<Transaction> {
  const { data } = await api.post<Transaction>('/transactions', payload)
  return data
}

export async function updateTransaction(
  id: number,
  payload: Omit<Transaction, 'id'>,
): Promise<Transaction> {
  const { data } = await api.put<Transaction>(`/transactions/${id}`, payload)
  return data
}

export async function deleteTransaction(id: number): Promise<void> {
  await api.delete(`/transactions/${id}`)
}

export async function fetchBudgets(yearMonth?: string): Promise<Budget[]> {
  const { data } = await api.get<Budget[]>('/budgets', { params: { yearMonth } })
  return data
}

export async function upsertBudget(payload: {
  category: Category
  limitAmount: number
  yearMonth: string
}): Promise<Budget> {
  const { data } = await api.post<Budget>('/budgets', payload)
  return data
}

export async function deleteBudget(id: number): Promise<void> {
  await api.delete(`/budgets/${id}`)
}

export async function fetchDashboard(yearMonth?: string): Promise<Dashboard> {
  const { data } = await api.get<Dashboard>('/dashboard', { params: { yearMonth } })
  return data
}

export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    return (err.response?.data as { message?: string })?.message ?? err.message
  }
  return 'Something went wrong'
}
