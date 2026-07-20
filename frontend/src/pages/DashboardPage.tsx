import { useEffect } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { loadDashboard } from '../store/financeSlice'
import { money, statusColor } from '../types'

const COLORS = ['#0b3d2e', '#1f8a5b', '#e85d4c', '#c98a00', '#3d7ea6', '#6b5b95', '#2a9d8f', '#8a5a44']

export default function DashboardPage() {
  const dispatch = useAppDispatch()
  const { dashboard, yearMonth, loading } = useAppSelector((s) => s.finance)

  useEffect(() => {
    void dispatch(loadDashboard(yearMonth))
  }, [dispatch, yearMonth])

  const chartData = Object.entries(dashboard?.expensesByCategory ?? {}).map(([name, value]) => ({
    name,
    value: Number(value),
  }))

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Income" value={money(dashboard?.totalIncome)} />
        <Stat label="Expenses" value={money(dashboard?.totalExpenses)} accent />
        <Stat label="Balance" value={money(dashboard?.balance)} />
        <Stat label="Budget left" value={money(dashboard?.remainingBudget)} />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--line)] bg-white/90 p-5">
          <h2 className="text-xl font-semibold">Expense breakdown</h2>
          <p className="mb-4 text-sm text-[var(--muted)]">Category share for {yearMonth}</p>
          {chartData.length === 0 ? (
            <p className="py-16 text-center text-sm text-[var(--muted)]">
              {loading ? 'Loading…' : 'No expenses this month yet.'}
            </p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={chartData} dataKey="value" nameKey="name" outerRadius={90} label>
                    {chartData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => money(Number(v))} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-white/90 p-5">
          <h2 className="text-xl font-semibold">Budget vs actual</h2>
          <p className="mb-4 text-sm text-[var(--muted)]">Green OK · Yellow ≥80% · Red over</p>
          <ul className="space-y-3">
            {(dashboard?.budgets ?? []).map((b) => (
              <li key={b.id}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-semibold">{b.category}</span>
                  <span style={{ color: statusColor(b.status) }}>
                    {money(b.spent)} / {money(b.limitAmount)} ({b.percentUsed}%)
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[var(--paper)]">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(b.percentUsed, 100)}%`,
                      background: statusColor(b.status),
                    }}
                  />
                </div>
              </li>
            ))}
            {(dashboard?.budgets?.length ?? 0) === 0 && (
              <li className="text-sm text-[var(--muted)]">No budgets set for this month.</li>
            )}
          </ul>
        </div>
      </section>
    </div>
  )
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-white/90 p-4">
      <p className="text-xs uppercase tracking-wide text-[var(--muted)]">{label}</p>
      <p className={`mt-1 text-2xl font-bold ${accent ? 'text-[var(--accent)]' : 'text-[var(--ink)]'}`}>
        {value}
      </p>
    </div>
  )
}
