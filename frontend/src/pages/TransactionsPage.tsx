import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { loadTransactions, removeTransaction, saveTransaction } from '../store/financeSlice'
import { CATEGORIES, money, type Category, type Transaction, type TransactionType } from '../types'

const emptyForm = {
  type: 'EXPENSE' as TransactionType,
  category: 'FOOD' as Category,
  amount: '',
  description: '',
  date: new Date().toISOString().slice(0, 10),
}

export default function TransactionsPage() {
  const dispatch = useAppDispatch()
  const { transactions, loading } = useAppSelector((s) => s.finance)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [q, setQ] = useState('')
  const [category, setCategory] = useState<Category | ''>('')
  const [type, setType] = useState<TransactionType | ''>('')

  useEffect(() => {
    void dispatch(loadTransactions({ q, category, type }))
  }, [dispatch, q, category, type])

  function startEdit(tx: Transaction) {
    setEditingId(tx.id)
    setForm({
      type: tx.type,
      category: tx.category,
      amount: String(tx.amount),
      description: tx.description,
      date: tx.date,
    })
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const payload = {
      type: form.type,
      category: form.category,
      amount: Number(form.amount),
      description: form.description,
      date: form.date,
    }
    await dispatch(saveTransaction({ id: editingId ?? undefined, data: payload }))
    setEditingId(null)
    setForm(emptyForm)
    await dispatch(loadTransactions({ q, category, type }))
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <form onSubmit={onSubmit} className="h-fit space-y-3 rounded-2xl border border-[var(--line)] bg-white/90 p-5">
        <h2 className="text-xl font-semibold">{editingId ? 'Edit transaction' : 'Add transaction'}</h2>
        <Field label="Type">
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value as TransactionType })}
            className="w-full rounded-md border border-[var(--line)] px-3 py-2"
          >
            <option value="EXPENSE">Expense</option>
            <option value="INCOME">Income</option>
          </select>
        </Field>
        <Field label="Category">
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
            className="w-full rounded-md border border-[var(--line)] px-3 py-2"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Amount">
          <input
            required
            type="number"
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            className="w-full rounded-md border border-[var(--line)] px-3 py-2"
          />
        </Field>
        <Field label="Description">
          <input
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-md border border-[var(--line)] px-3 py-2"
          />
        </Field>
        <Field label="Date">
          <input
            required
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full rounded-md border border-[var(--line)] px-3 py-2"
          />
        </Field>
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 rounded-md bg-[var(--ink)] py-2 text-sm font-semibold text-white"
          >
            {editingId ? 'Update' : 'Create'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null)
                setForm(emptyForm)
              }}
              className="rounded-md border border-[var(--line)] px-3 py-2 text-sm"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="rounded-2xl border border-[var(--line)] bg-white/90 p-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <input
            placeholder="Search description…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="flex-1 rounded-md border border-[var(--line)] px-3 py-2"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category | '')}
            className="rounded-md border border-[var(--line)] px-3 py-2"
          >
            <option value="">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as TransactionType | '')}
            className="rounded-md border border-[var(--line)] px-3 py-2"
          >
            <option value="">All types</option>
            <option value="INCOME">Income</option>
            <option value="EXPENSE">Expense</option>
          </select>
        </div>

        <ul className="divide-y divide-[var(--line)]">
          {transactions.map((tx) => (
            <li key={tx.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">{tx.description}</p>
                <p className="text-xs text-[var(--muted)]">
                  {tx.date} · {tx.category} · {tx.type}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`font-bold ${tx.type === 'INCOME' ? 'text-[var(--good)]' : 'text-[var(--accent)]'}`}
                >
                  {tx.type === 'INCOME' ? '+' : '-'}
                  {money(tx.amount)}
                </span>
                <button type="button" className="text-sm font-semibold" onClick={() => startEdit(tx)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="text-sm font-semibold text-[var(--over)]"
                  onClick={() => void dispatch(removeTransaction(tx.id))}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
          {transactions.length === 0 && (
            <li className="py-10 text-center text-sm text-[var(--muted)]">No transactions match.</li>
          )}
        </ul>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm">
      {label}
      <div className="mt-1">{children}</div>
    </label>
  )
}
