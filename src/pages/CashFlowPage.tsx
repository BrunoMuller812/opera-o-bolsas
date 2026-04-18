import { useMemo, useState } from 'react'
import { useAppState } from '../context/useAppState'
import { formatBRL, formatDateLabel, formatMonthYear } from '../lib/format'
import { newId } from '../lib/id'
import type { CashFlowEntry } from '../lib/types'

function monthKeyNow() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  return `${y}-${m}`
}

type Grouped = { day: string; entries: CashFlowEntry[] }

export function CashFlowPage() {
  const { cashFlow, setCashFlow } = useAppState()
  const [month, setMonth] = useState(monthKeyNow)

  const [type, setType] = useState<'income' | 'expense'>('expense')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')

  const filtered = useMemo(
    () => cashFlow.filter((e) => e.date.startsWith(month)).sort((a, b) => (a.date < b.date ? 1 : -1)),
    [cashFlow, month],
  )

  const totals = useMemo(() => {
    const income = filtered.filter((e) => e.type === 'income').reduce((s, e) => s + e.amount, 0)
    const expense = filtered.filter((e) => e.type === 'expense').reduce((s, e) => s + e.amount, 0)
    return { income, expense, balance: income - expense }
  }, [filtered])

  const byDay: Grouped[] = useMemo(() => {
    const map = new Map<string, CashFlowEntry[]>()
    for (const e of filtered) {
      const day = e.date
      if (!map.has(day)) map.set(day, [])
      map.get(day)!.push(e)
    }
    return [...map.entries()]
      .sort((a, b) => (a[0] < b[0] ? 1 : -1))
      .map(([day, entries]) => ({
        day,
        entries: entries.sort((a, b) => (a.type === b.type ? b.amount - a.amount : a.type === 'income' ? -1 : 1)),
      }))
  }, [filtered])

  function addEntry(e: React.FormEvent) {
    e.preventDefault()
    const v = parseFloat(amount.replace(',', '.'))
    if (!Number.isFinite(v) || v <= 0) return
    const entry: CashFlowEntry = {
      id: newId(),
      type,
      amount: v,
      date,
      category: category.trim() || 'Geral',
      description: description.trim() || '—',
    }
    setCashFlow((prev) => [entry, ...prev])
    setAmount('')
    setDescription('')
  }

  function removeEntry(id: string) {
    if (!confirm('Remover este lançamento?')) return
    setCashFlow((prev) => prev.filter((x) => x.id !== id))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-stone-900">Fluxo de caixa</h1>
        <p className="mt-1 text-sm text-stone-600">Entradas e saídas por mês, agrupadas por dia.</p>
      </div>

      <label className="block rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <span className="text-xs font-medium text-stone-600">Mês</span>
        <input
          type="month"
          className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm outline-none focus:border-amber-800 focus:bg-white focus:ring-2 focus:ring-amber-800/20"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />
        <p className="mt-2 text-xs capitalize text-stone-500">{formatMonthYear(month)}</p>
      </label>

      <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-stone-800">Resumo do mês</h2>
        <dl className="mt-3 grid gap-2 text-sm">
          <div className="flex justify-between gap-2">
            <dt className="text-stone-500">Entradas</dt>
            <dd className="tabular-nums font-medium text-emerald-700">{formatBRL(totals.income)}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-stone-500">Saídas</dt>
            <dd className="tabular-nums font-medium text-red-700">{formatBRL(totals.expense)}</dd>
          </div>
          <div className="flex justify-between gap-2 border-t border-stone-100 pt-2">
            <dt className="font-medium text-stone-800">Saldo</dt>
            <dd className="tabular-nums font-semibold text-stone-900">{formatBRL(totals.balance)}</dd>
          </div>
        </dl>
      </section>

      <form onSubmit={addEntry} className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-stone-800">Novo lançamento</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-medium text-stone-600">Tipo</span>
            <select
              className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm outline-none focus:border-amber-800 focus:bg-white focus:ring-2 focus:ring-amber-800/20"
              value={type}
              onChange={(e) => setType(e.target.value as 'income' | 'expense')}
            >
              <option value="income">Entrada</option>
              <option value="expense">Saída</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-medium text-stone-600">Valor (R$)</span>
            <input
              required
              inputMode="decimal"
              className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm outline-none focus:border-amber-800 focus:bg-white focus:ring-2 focus:ring-amber-800/20"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0,00"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-stone-600">Data</span>
            <input
              type="date"
              required
              className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm outline-none focus:border-amber-800 focus:bg-white focus:ring-2 focus:ring-amber-800/20"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-stone-600">Categoria</span>
            <input
              className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm outline-none focus:border-amber-800 focus:bg-white focus:ring-2 focus:ring-amber-800/20"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Materiais, frete…"
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-xs font-medium text-stone-600">Descrição</span>
            <input
              className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm outline-none focus:border-amber-800 focus:bg-white focus:ring-2 focus:ring-amber-800/20"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detalhe do lançamento"
            />
          </label>
        </div>
        <button
          type="submit"
          className="min-h-11 w-full rounded-xl bg-amber-800 px-4 text-sm font-medium text-white hover:bg-amber-900 sm:w-auto"
        >
          Adicionar
        </button>
      </form>

      <section>
        <h2 className="text-sm font-semibold text-stone-800">Por dia</h2>
        {byDay.length === 0 ? (
          <p className="mt-3 rounded-2xl border border-dashed border-stone-200 py-10 text-center text-sm text-stone-500">
            Nenhum lançamento neste mês.
          </p>
        ) : (
          <ul className="mt-3 space-y-4">
            {byDay.map(({ day, entries }) => (
              <li key={day}>
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  {formatDateLabel(day)} · {day}
                </p>
                <ul className="mt-2 space-y-2">
                  {entries.map((e) => (
                    <li
                      key={e.id}
                      className="flex flex-col gap-2 rounded-2xl border border-stone-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-stone-900">{e.description}</p>
                        <p className="text-xs text-stone-500">
                          {e.category} · {e.type === 'income' ? 'Entrada' : 'Saída'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-sm font-semibold tabular-nums ${
                            e.type === 'income' ? 'text-emerald-700' : 'text-red-700'
                          }`}
                        >
                          {e.type === 'income' ? '+' : '−'}
                          {formatBRL(e.amount)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeEntry(e.id)}
                          className="min-h-9 rounded-lg border border-stone-200 px-2 text-xs font-medium text-stone-600 hover:bg-stone-50"
                        >
                          Remover
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
