import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit'
import * as api from '../api/client'
import type { AuthUser, Budget, Dashboard, Transaction, Category, TransactionType } from '../types'

const STORAGE_KEY = 'finance_auth'

function loadAuth(): AuthUser | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}

interface FinanceState {
  auth: AuthUser | null
  transactions: Transaction[]
  budgets: Budget[]
  dashboard: Dashboard | null
  yearMonth: string
  loading: boolean
  error: string | null
}

const initialState: FinanceState = {
  auth: loadAuth(),
  transactions: [],
  budgets: [],
  dashboard: null,
  yearMonth: new Date().toISOString().slice(0, 7),
  loading: false,
  error: null,
}

export const loginThunk = createAsyncThunk(
  'finance/login',
  async (payload: { email: string; password: string }, { rejectWithValue }) => {
    try {
      return await api.login(payload.email, payload.password)
    } catch (e) {
      return rejectWithValue(api.getErrorMessage(e))
    }
  },
)

export const registerThunk = createAsyncThunk(
  'finance/register',
  async (
    payload: { email: string; password: string; displayName: string },
    { rejectWithValue },
  ) => {
    try {
      return await api.register(payload.email, payload.password, payload.displayName)
    } catch (e) {
      return rejectWithValue(api.getErrorMessage(e))
    }
  },
)

export const loadTransactions = createAsyncThunk(
  'finance/loadTransactions',
  async (
    params: {
      q?: string
      category?: Category | ''
      type?: TransactionType | ''
      from?: string
      to?: string
    },
    { rejectWithValue },
  ) => {
    try {
      return await api.fetchTransactions(params)
    } catch (e) {
      return rejectWithValue(api.getErrorMessage(e))
    }
  },
)

export const saveTransaction = createAsyncThunk(
  'finance/saveTransaction',
  async (
    payload: { id?: number; data: Omit<Transaction, 'id'> },
    { rejectWithValue },
  ) => {
    try {
      if (payload.id) return await api.updateTransaction(payload.id, payload.data)
      return await api.createTransaction(payload.data)
    } catch (e) {
      return rejectWithValue(api.getErrorMessage(e))
    }
  },
)

export const removeTransaction = createAsyncThunk(
  'finance/removeTransaction',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.deleteTransaction(id)
      return id
    } catch (e) {
      return rejectWithValue(api.getErrorMessage(e))
    }
  },
)

export const loadDashboard = createAsyncThunk(
  'finance/loadDashboard',
  async (yearMonth: string, { rejectWithValue }) => {
    try {
      return await api.fetchDashboard(yearMonth)
    } catch (e) {
      return rejectWithValue(api.getErrorMessage(e))
    }
  },
)

export const loadBudgets = createAsyncThunk(
  'finance/loadBudgets',
  async (yearMonth: string, { rejectWithValue }) => {
    try {
      return await api.fetchBudgets(yearMonth)
    } catch (e) {
      return rejectWithValue(api.getErrorMessage(e))
    }
  },
)

export const saveBudget = createAsyncThunk(
  'finance/saveBudget',
  async (
    payload: { category: Category; limitAmount: number; yearMonth: string },
    { rejectWithValue },
  ) => {
    try {
      return await api.upsertBudget(payload)
    } catch (e) {
      return rejectWithValue(api.getErrorMessage(e))
    }
  },
)

export const removeBudget = createAsyncThunk(
  'finance/removeBudget',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.deleteBudget(id)
      return id
    } catch (e) {
      return rejectWithValue(api.getErrorMessage(e))
    }
  },
)

const financeSlice = createSlice({
  name: 'finance',
  initialState,
  reducers: {
    logout(state) {
      state.auth = null
      state.transactions = []
      state.budgets = []
      state.dashboard = null
      localStorage.removeItem(STORAGE_KEY)
    },
    setYearMonth(state, action: PayloadAction<string>) {
      state.yearMonth = action.payload
    },
    clearError(state) {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    const pending = (state: FinanceState) => {
      state.loading = true
      state.error = null
    }
    const rejected = (state: FinanceState, action: { payload: unknown }) => {
      state.loading = false
      state.error = String(action.payload ?? 'Request failed')
    }

    builder
      .addCase(loginThunk.pending, pending)
      .addCase(registerThunk.pending, pending)
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false
        state.auth = action.payload
        localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload))
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.loading = false
        state.auth = action.payload
        localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload))
      })
      .addCase(loginThunk.rejected, rejected)
      .addCase(registerThunk.rejected, rejected)
      .addCase(loadTransactions.fulfilled, (state, action) => {
        state.loading = false
        state.transactions = action.payload
      })
      .addCase(loadTransactions.rejected, rejected)
      .addCase(saveTransaction.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(saveTransaction.rejected, rejected)
      .addCase(removeTransaction.fulfilled, (state, action) => {
        state.loading = false
        state.transactions = state.transactions.filter((t) => t.id !== action.payload)
      })
      .addCase(removeTransaction.rejected, rejected)
      .addCase(loadDashboard.fulfilled, (state, action) => {
        state.loading = false
        state.dashboard = action.payload
      })
      .addCase(loadDashboard.rejected, rejected)
      .addCase(loadBudgets.fulfilled, (state, action) => {
        state.loading = false
        state.budgets = action.payload
      })
      .addCase(loadBudgets.rejected, rejected)
      .addCase(saveBudget.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(saveBudget.rejected, rejected)
      .addCase(removeBudget.fulfilled, (state, action) => {
        state.loading = false
        state.budgets = state.budgets.filter((b) => b.id !== action.payload)
      })
      .addCase(removeBudget.rejected, rejected)
  },
})

export const { logout, setYearMonth, clearError } = financeSlice.actions
export default financeSlice.reducer
