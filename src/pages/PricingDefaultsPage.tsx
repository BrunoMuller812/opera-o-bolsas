import { useAppState } from '../context/useAppState'
import type { PricingDefaults } from '../lib/types'

function pctField(
  label: string,
  key: keyof PricingDefaults,
  value: PricingDefaults,
  onChange: (p: PricingDefaults) => void,
  hint: string,
) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-stone-600">{label}</span>
      <div className="relative mt-1">
        <input
          type="number"
          inputMode="decimal"
          step="0.1"
          min={0}
          className="w-full min-h-11 rounded-xl border border-stone-200 bg-stone-50 pr-8 pl-3 text-sm outline-none ring-amber-800/20 focus:border-amber-800 focus:bg-white focus:ring-2"
          value={value[key]}
          onChange={(e) => onChange({ ...value, [key]: parseFloat(e.target.value) || 0 })}
        />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-stone-400">%</span>
      </div>
      <span className="mt-1 block text-xs text-stone-500">{hint}</span>
    </label>
  )
}

export function PricingDefaultsPage() {
  const { pricingDefaults, setPricingDefaults } = useAppState()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-stone-900">Precificação padrão</h1>
        <p className="mt-1 text-sm text-stone-600">
          Estes percentuais preenchem automaticamente novos projetos e a calculadora rápida. Você pode ajustar por projeto
          depois. Alterações são salvas automaticamente.
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          {pctField('Custo administrativo', 'adminPct', pricingDefaults, setPricingDefaults, 'Sobre o custo direto de materiais.')}
          {pctField('Custo variável', 'variablePct', pricingDefaults, setPricingDefaults, 'Sobre custo direto + administrativo.')}
          {pctField('Impostos', 'taxPct', pricingDefaults, setPricingDefaults, 'Sobre o valor antes do imposto (pré-tributação).')}
          {pctField('Margem de lucro', 'marginPct', pricingDefaults, setPricingDefaults, 'Sobre o custo total (markup).')}
        </div>
      </div>
    </div>
  )
}
