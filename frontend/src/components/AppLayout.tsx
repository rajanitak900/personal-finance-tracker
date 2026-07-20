import { NavLink, Outlet } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { logout, setYearMonth } from '../store/financeSlice'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 text-sm font-semibold transition ${
    isActive ? 'text-[var(--ink)] border-b-2 border-[var(--ink)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'
  }`

export default function AppLayout() {
  const dispatch = useAppDispatch()
  const { auth, yearMonth, error } = useAppSelector((s) => s.finance)

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pb-10 pt-6 sm:px-6">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="brand text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">Ledgerly</p>
          <p className="mt-1 max-w-md text-sm text-[var(--muted)]">
            Track income, expenses, and monthly budgets in one calm place.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm text-[var(--muted)]">
            Month{' '}
            <input
              type="month"
              value={yearMonth}
              onChange={(e) => dispatch(setYearMonth(e.target.value))}
              className="ml-1 rounded-md border border-[var(--line)] bg-white px-2 py-1 text-[var(--ink)]"
            />
          </label>
          <span className="text-sm font-medium">{auth?.displayName}</span>
          <button
            type="button"
            onClick={() => dispatch(logout())}
            className="rounded-md border border-[var(--line)] bg-white px-3 py-1.5 text-sm font-semibold hover:bg-[var(--paper)]"
          >
            Log out
          </button>
        </div>
      </header>

      <nav className="mb-6 flex gap-1 overflow-x-auto border-b border-[var(--line)]">
        <NavLink to="/" end className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to="/transactions" className={linkClass}>
          Transactions
        </NavLink>
        <NavLink to="/budgets" className={linkClass}>
          Budgets
        </NavLink>
      </nav>

      {error && (
        <div className="mb-4 rounded-md border border-[var(--over)]/30 bg-[#fff1ef] px-3 py-2 text-sm text-[var(--over)]">
          {error}
        </div>
      )}

      <Outlet />
    </div>
  )
}
