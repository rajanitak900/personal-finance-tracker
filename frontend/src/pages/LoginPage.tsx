import { useState, type FormEvent } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { clearError, loginThunk, registerThunk } from '../store/financeSlice'

export default function LoginPage() {
  const dispatch = useAppDispatch()
  const { loading, error } = useAppSelector((s) => s.finance)
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('demo@finance.app')
  const [password, setPassword] = useState('demo1234')
  const [displayName, setDisplayName] = useState('')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    dispatch(clearError())
    if (mode === 'login') {
      await dispatch(loginThunk({ email, password }))
    } else {
      await dispatch(registerThunk({ email, password, displayName }))
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <h1 className="brand text-center text-4xl font-bold text-[var(--ink)]">Ledgerly</h1>
        <p className="mt-2 text-center text-[var(--muted)]">
          Personal finance tracker with budget vs actual insights.
        </p>

        <form
          onSubmit={onSubmit}
          className="mt-8 space-y-4 rounded-2xl border border-[var(--line)] bg-white/90 p-6 shadow-[0_20px_50px_-30px_rgba(11,61,46,0.45)]"
        >
          <div className="flex rounded-lg bg-[var(--paper)] p-1">
            <button
              type="button"
              className={`flex-1 rounded-md py-2 text-sm font-semibold ${mode === 'login' ? 'bg-white text-[var(--ink)]' : 'text-[var(--muted)]'}`}
              onClick={() => setMode('login')}
            >
              Sign in
            </button>
            <button
              type="button"
              className={`flex-1 rounded-md py-2 text-sm font-semibold ${mode === 'register' ? 'bg-white text-[var(--ink)]' : 'text-[var(--muted)]'}`}
              onClick={() => setMode('register')}
            >
              Register
            </button>
          </div>

          {mode === 'register' && (
            <label className="block text-sm">
              Display name
              <input
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="mt-1 w-full rounded-md border border-[var(--line)] px-3 py-2"
              />
            </label>
          )}

          <label className="block text-sm">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-md border border-[var(--line)] px-3 py-2"
            />
          </label>

          <label className="block text-sm">
            Password
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-md border border-[var(--line)] px-3 py-2"
            />
          </label>

          {error && <p className="text-sm text-[var(--over)]">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-[var(--ink)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--ink-soft)] disabled:opacity-60"
          >
            {loading ? 'Please wait…' : mode === 'login' ? 'Enter dashboard' : 'Create account'}
          </button>

          <p className="text-center text-xs text-[var(--muted)]">
            Demo: demo@finance.app / demo1234
          </p>
        </form>
      </div>
    </div>
  )
}
