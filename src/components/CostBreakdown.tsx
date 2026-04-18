import { computePricing } from '../lib/pricing'
import { formatBRL } from '../lib/format'
import type { PricingDefaults, ProjectMaterialLine } from '../lib/types'

type Props = {
  lines: ProjectMaterialLine[]
  pricing: PricingDefaults
}

export function CostBreakdown({ lines, pricing }: Props) {
  const b = computePricing(lines, pricing)

  const rows: { label: string; value: number; hint?: string }[] = [
    { label: 'Custo direto (materiais)', value: b.directCost },
    {
      label: `Administrativo (${pricing.adminPct}%)`,
      value: b.adminAmount,
      hint: 'Sobre o custo direto',
    },
    {
      label: `Custo variável (${pricing.variablePct}%)`,
      value: b.variableAmount,
      hint: 'Sobre custo direto + administrativo',
    },
    { label: 'Custo total', value: b.totalCost },
    {
      label: `Margem (${pricing.marginPct}%)`,
      value: b.priceBeforeTax - b.totalCost,
      hint: 'Aplicada sobre o custo total',
    },
    {
      label: `Impostos (${pricing.taxPct}%)`,
      value: b.taxAmount,
      hint: 'Sobre o preço antes do imposto',
    },
    { label: 'Preço sugerido', value: b.suggestedPrice },
  ]

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-stone-800">Calculadora / resumo</h2>
      <p className="mt-1 text-xs text-stone-500">
        Administrativo e variável em cadeia; margem sobre custo total; imposto sobre o valor pré-tributação.
      </p>
      <ul className="mt-4 space-y-3">
        {rows.map((r) => (
          <li
            key={r.label}
            className={`flex flex-col gap-0.5 border-b border-stone-100 pb-3 last:border-0 last:pb-0 ${
              r.label === 'Preço sugerido' ? 'pt-1 font-semibold text-stone-900' : ''
            }`}
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm text-stone-700">{r.label}</span>
              <span className="text-sm tabular-nums text-stone-900">{formatBRL(r.value)}</span>
            </div>
            {r.hint ? <span className="text-xs text-stone-400">{r.hint}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  )
}
