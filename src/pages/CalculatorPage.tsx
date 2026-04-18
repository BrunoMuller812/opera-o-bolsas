import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../context/useAppState'
import { ProjectCostForm } from '../components/ProjectCostForm'
import { newId } from '../lib/id'
import type { PricingDefaults, ProjectMaterialLine } from '../lib/types'

function clonePricing(p: PricingDefaults): PricingDefaults {
  return { ...p }
}

export function CalculatorPage() {
  const navigate = useNavigate()
  const { materials, pricingDefaults, upsertProject } = useAppState()
  const [lines, setLines] = useState<ProjectMaterialLine[]>([])
  const [pricing, setPricing] = useState(() => clonePricing(pricingDefaults))

  function saveAsProject() {
    const name = window.prompt('Nome do projeto para salvar?', 'Novo projeto')
    if (name === null) return
    const project = {
      id: newId(),
      name: name.trim() || 'Projeto sem nome',
      createdAt: new Date().toISOString(),
      lines,
      pricing: clonePricing(pricing),
    }
    upsertProject(project)
    navigate(`/projetos/${project.id}`)
  }

  function resetToDefaults() {
    setPricing(clonePricing(pricingDefaults))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-stone-900">Calculadora rápida</h1>
        <p className="mt-1 text-sm text-stone-600">
          Simule custos sem salvar. Quando fechar, você pode gravar como projeto.
        </p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={saveAsProject}
            className="min-h-11 rounded-xl border border-amber-800 bg-amber-50 px-4 text-sm font-medium text-amber-950 hover:bg-amber-100"
          >
            Salvar como novo projeto
          </button>
          <button
            type="button"
            onClick={resetToDefaults}
            className="min-h-11 rounded-xl border border-stone-200 bg-white px-4 text-sm font-medium text-stone-800 hover:border-stone-300"
          >
            Usar precificação padrão atual
          </button>
        </div>
      </div>

      <ProjectCostForm
        materials={materials}
        lines={lines}
        onLinesChange={setLines}
        pricing={pricing}
        onPricingChange={setPricing}
      />
    </div>
  )
}
