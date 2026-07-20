import { useEffect, useState, type FormEvent } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { loadBudgets, removeBudget, saveBudget } from '../store/financeSlice'
import { CATEGORIES, money, statusColor, type Category } from '../types'

export default function BudgetsPage() {
  const dispatch = useAppDispatch()
  const { budgets, yearMonth, loading } = useAppSelector((s) => s.finance)
  const [category, setCategory] = useState<Category>('FOOD')
  const [limitAmount, setLimitAmount] = useState('200')

  useEffect(() => {
    void dispatch(loadBudgets(yearMonth))
  }, [dispatch, yearMonth])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    await dispatch(
      saveBudget({ category, limitAmount: Number(limitAmount), yearMonth }),
    )
    await dispatch(loadBudgets(yearMonth))
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <form onSubmit={onSubmit} className="h-fit space-y-3 rounded-2xl border border-[var(--line)] bg-white/90 p-5">
        <h2 className="text-xl font-semibold">Set category budget</h2>
        <p className="text-sm text-[var(--muted)]">Applies to {yearMonth}. Upserts if category exists.</p>
        <label className="block text-sm">
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="mt-1 w-full rounded-md border border-[var(--line)] px-3 py-2"
          >
            {CATEGORIES.filter((c) => c !== 'SALARY' && c !== 'FREELANCE').map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          Monthly limit
          <input
            required
            type="number"
            min="0.01"
            step="0.01"
            value={limitAmount}
            onChange={(e) => setLimitAmount(e.target.value)}
            className="mt-1 w-full rounded-md border border-[var(--line)] px-3 py-2"
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-[var(--ink)] py-2 text-sm font-semibold text-white"
        >
          Save budget
        </button>
      </form>

      <div className="rounded-2xl border border-[var(--line)] bg-white/90 p-5">
        <h2 className="mb-4 text-xl font-semibold">Budgets for {yearMonth}</h2>
        <ul className="space-y-4">
          {budgets.map((b) => (
            <li key={b.id} className="rounded-xl border border-[var(--line)] p-4">
              <div className="mb-2 flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{b.category}</p>
                  <p className="text-xs text-[var(--muted)]" style={{ color: statusColor(b.status) }}>
                    Status: {b.status} · {b.percentUsed}% used
                  </p>
                </div>
                <button
                  type="button"
                  className="text-sm font-semibold text-[var(--over)]"
                  onClick={() => void dispatch(removeBudget(b.id)).then(() => dispatch(loadBudgets(yearMonth)))}
                >
                  Delete
                </button>
              </div>
              <p className="text-sm">
                Spent {money(b.spent)} of {money(b.limitAmount)} · Remaining {money(b.remaining)}
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--paper)]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.min(b.percentUsed, 100)}%`,
                    background: statusColor(b.status),
                  }}
                />
              </div>
            </li>
          ))}
          {budgets.length === 0 && (
            <li className="py-10 text-center text-sm text-[var(--muted)]">No budgets yet for this month.</li>
          )}
        </ul>
      </div>
    </div>
  )
}
