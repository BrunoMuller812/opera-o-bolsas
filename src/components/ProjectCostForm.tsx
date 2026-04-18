import type { Material, PricingDefaults, ProjectMaterialLine } from '../lib/types'
import { newId } from '../lib/id'
import { CostBreakdown } from './CostBreakdown'

type Props = {
  materials: Material[]
  lines: ProjectMaterialLine[]
  onLinesChange: (lines: ProjectMaterialLine[]) => void
  pricing: PricingDefaults
  onPricingChange: (p: PricingDefaults) => void
}

export function ProjectCostForm({ materials, lines, onLinesChange, pricing, onPricingChange }: Props) {
  function addLine() {
    onLinesChange([
      ...lines,
      { id: newId(), name: '', quantity: 1, unitPrice: 0 },
    ])
  }

  function updateLine(id: string, patch: Partial<ProjectMaterialLine>) {
    onLinesChange(lines.map((l) => (l.id === id ? { ...l, ...patch } : l)))
  }

  function removeLine(id: string) {
    onLinesChange(lines.filter((l) => l.id !== id))
  }

  function pickMaterial(lineId: string, materialId: string) {
    const m = materials.find((x) => x.id === materialId)
    if (!m) return
    updateLine(lineId, {
      materialId: m.id,
      name: m.name,
      unitPrice: m.pricePerUnit,
    })
  }

  const sortedMat = [...materials].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-stone-800">Materiais do projeto</h2>
          <button
            type="button"
            onClick={addLine}
            className="min-h-10 rounded-xl bg-stone-900 px-3 text-sm font-medium text-white hover:bg-stone-800"
          >
            Adicionar linha
          </button>
        </div>

        {sortedMat.length > 0 ? (
          <p className="mt-2 text-xs text-stone-500">Em cada linha você pode importar da biblioteca ou preencher manualmente.</p>
        ) : (
          <p className="mt-2 text-xs text-amber-800">
            Biblioteca vazia — preencha nome e preço manualmente ou cadastre materiais em Materiais.
          </p>
        )}

        <ul className="mt-4 space-y-4">
          {lines.length === 0 ? (
            <li className="rounded-xl border border-dashed border-stone-200 py-8 text-center text-sm text-stone-500">
              Nenhuma linha. Toque em &quot;Adicionar linha&quot;.
            </li>
          ) : (
            lines.map((line) => (
              <li key={line.id} className="rounded-xl border border-stone-100 bg-stone-50/80 p-3">
                {sortedMat.length > 0 ? (
                  <label className="block">
                    <span className="text-xs font-medium text-stone-600">Da biblioteca (opcional)</span>
                    <select
                      className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-white px-3 text-sm outline-none focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20"
                      value={line.materialId ?? ''}
                      onChange={(e) => {
                        const v = e.target.value
                        if (!v) {
                          updateLine(line.id, { materialId: undefined })
                          return
                        }
                        pickMaterial(line.id, v)
                      }}
                    >
                      <option value="">— manual —</option>
                      {sortedMat.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} ({m.unit})
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}
                <div className="mt-3 grid gap-3 sm:grid-cols-12">
                  <label className="block sm:col-span-5">
                    <span className="text-xs font-medium text-stone-600">Descrição</span>
                    <input
                      className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-white px-3 text-sm outline-none focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20"
                      value={line.name}
                      onChange={(e) => updateLine(line.id, { name: e.target.value })}
                      placeholder="Material"
                    />
                  </label>
                  <label className="block sm:col-span-3">
                    <span className="text-xs font-medium text-stone-600">Qtd</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step="any"
                      className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-white px-3 text-sm outline-none focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20"
                      value={line.quantity}
                      onChange={(e) => updateLine(line.id, { quantity: parseFloat(e.target.value) || 0 })}
                    />
                  </label>
                  <label className="block sm:col-span-3">
                    <span className="text-xs font-medium text-stone-600">R$ unit.</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step="0.01"
                      className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-white px-3 text-sm outline-none focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20"
                      value={line.unitPrice || ''}
                      onChange={(e) => updateLine(line.id, { unitPrice: parseFloat(e.target.value) || 0 })}
                    />
                  </label>
                  <div className="flex items-end sm:col-span-1">
                    <button
                      type="button"
                      onClick={() => removeLine(line.id)}
                      className="min-h-11 w-full rounded-xl border border-red-200 bg-red-50 text-sm font-medium text-red-800 hover:bg-red-100"
                      aria-label="Remover linha"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </li>
            ))
          )}
        </ul>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-stone-800">Percentuais deste cálculo</h2>
        <p className="mt-1 text-xs text-stone-500">Ajuste aqui sem alterar o padrão global (salvo em Precificação).</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {(
            [
              ['adminPct', 'Administrativo %'],
              ['variablePct', 'Variável %'],
              ['taxPct', 'Imposto %'],
              ['marginPct', 'Margem %'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block">
              <span className="text-xs font-medium text-stone-600">{label}</span>
              <input
                type="number"
                inputMode="decimal"
                step="0.1"
                min={0}
                className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm outline-none focus:border-amber-800 focus:bg-white focus:ring-2 focus:ring-amber-800/20"
                value={pricing[key]}
                onChange={(e) => onPricingChange({ ...pricing, [key]: parseFloat(e.target.value) || 0 })}
              />
            </label>
          ))}
        </div>
      </section>

      <CostBreakdown lines={lines} pricing={pricing} />
    </div>
  )
}
