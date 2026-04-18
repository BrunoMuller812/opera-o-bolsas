import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { useAppState } from '../context/useAppState'
import { formatBRL, formatMonthYear } from '../lib/format'

function monthKeyNow() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  return `${y}-${m}`
}

export function HomePage() {
  const { projects, cashFlow, materials } = useAppState()
  const month = monthKeyNow()

  const cashMonth = useMemo(() => {
    const entries = cashFlow.filter((e) => e.date.startsWith(month))
    const income = entries.filter((e) => e.type === 'income').reduce((s, e) => s + e.amount, 0)
    const expense = entries.filter((e) => e.type === 'expense').reduce((s, e) => s + e.amount, 0)
    return { income, expense, balance: income - expense, count: entries.length }
  }, [cashFlow, month])

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-stone-200 bg-gradient-to-br from-amber-50 to-white p-4 shadow-sm">
        <h1 className="text-lg font-semibold text-stone-900">Painel</h1>
        <p className="mt-1 text-sm text-stone-600">
          Cadastre materiais, monte projetos de bolsa e acompanhe o fluxo de caixa por mês e por dia.
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Link
            to="/projetos/novo"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-amber-800 px-4 text-center text-sm font-medium text-white shadow-sm hover:bg-amber-900"
          >
            Novo projeto
          </Link>
          <Link
            to="/calculadora"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-stone-200 bg-white px-4 text-center text-sm font-medium text-stone-800 hover:border-stone-300"
          >
            Calculadora rápida
          </Link>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-stone-500">Projetos</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-stone-900">{projects.length}</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-stone-500">Materiais</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-stone-900">{materials.length}</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-stone-500">Mês atual</p>
          <p className="mt-1 text-sm font-medium capitalize text-stone-800">{formatMonthYear(month)}</p>
          <p className="mt-1 text-xs text-stone-500">{cashMonth.count} lançamentos</p>
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-stone-800">Fluxo do mês</h2>
          <Link to="/fluxo" className="text-xs font-medium text-amber-900 hover:underline">
            Ver detalhes
          </Link>
        </div>
        <dl className="mt-3 grid gap-2 text-sm">
          <div className="flex justify-between gap-2">
            <dt className="text-stone-500">Entradas</dt>
            <dd className="tabular-nums font-medium text-emerald-700">{formatBRL(cashMonth.income)}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-stone-500">Saídas</dt>
            <dd className="tabular-nums font-medium text-red-700">{formatBRL(cashMonth.expense)}</dd>
          </div>
          <div className="flex justify-between gap-2 border-t border-stone-100 pt-2">
            <dt className="font-medium text-stone-800">Saldo</dt>
            <dd className="tabular-nums font-semibold text-stone-900">{formatBRL(cashMonth.balance)}</dd>
          </div>
        </dl>
      </section>
    </div>
  )
}
