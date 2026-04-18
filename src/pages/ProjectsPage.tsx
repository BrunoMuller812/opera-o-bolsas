import { Link } from 'react-router-dom'
import { useAppState } from '../context/useAppState'
import { computePricing } from '../lib/pricing'
import { formatBRL } from '../lib/format'

export function ProjectsPage() {
  const { projects } = useAppState()
  const list = [...projects].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-stone-900">Projetos</h1>
          <p className="mt-1 text-sm text-stone-600">Cada projeto guarda materiais, percentuais e o preço sugerido.</p>
        </div>
        <Link
          to="/projetos/novo"
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-amber-800 px-4 text-sm font-medium text-white hover:bg-amber-900"
        >
          Novo projeto
        </Link>
      </div>

      <ul className="space-y-2">
        {list.length === 0 ? (
          <li className="rounded-2xl border border-dashed border-stone-200 bg-white/50 px-4 py-10 text-center text-sm text-stone-500">
            Nenhum projeto ainda.{' '}
            <Link to="/projetos/novo" className="font-medium text-amber-900 hover:underline">
              Criar o primeiro
            </Link>
            .
          </li>
        ) : (
          list.map((p) => {
            const price = computePricing(p.lines, p.pricing).suggestedPrice
            return (
              <li key={p.id}>
                <Link
                  to={`/projetos/${p.id}`}
                  className="flex flex-col gap-1 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition-colors hover:border-amber-200 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-stone-900">{p.name || 'Sem nome'}</p>
                    <p className="text-xs text-stone-500">
                      {new Date(p.createdAt).toLocaleString('pt-BR', {
                        dateStyle: 'short',
                        timeStyle: 'short',
                      })}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold tabular-nums text-stone-800">{formatBRL(price)}</p>
                </Link>
              </li>
            )
          })
        )}
      </ul>
    </div>
  )
}
