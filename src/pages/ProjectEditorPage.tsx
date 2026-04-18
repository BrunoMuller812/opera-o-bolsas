import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useAppState } from '../context/useAppState'
import { newId } from '../lib/id'
import type { PricingDefaults, Project, ProjectMaterialLine } from '../lib/types'
import { ProjectCostForm } from '../components/ProjectCostForm'

function clonePricing(p: PricingDefaults): PricingDefaults {
  return { ...p }
}

type BodyProps = {
  isNew: boolean
  existing: Project | undefined
  pricingDefaults: PricingDefaults
}

function ProjectEditorBody({ isNew, existing, pricingDefaults }: BodyProps) {
  const navigate = useNavigate()
  const { materials, upsertProject, deleteProject } = useAppState()

  const [name, setName] = useState(() => (isNew ? '' : existing!.name))
  const [notes, setNotes] = useState(() => (isNew ? '' : existing!.notes ?? ''))
  const [lines, setLines] = useState<ProjectMaterialLine[]>(() => (isNew ? [] : existing!.lines))
  const [pricing, setPricing] = useState(() =>
    isNew ? clonePricing(pricingDefaults) : clonePricing(existing!.pricing),
  )
  const [newProjectId, setNewProjectId] = useState<string | null>(null)

  const projectId = !isNew ? existing!.id : newProjectId

  function save() {
    const id = projectId ?? newId()
    const project: Project = {
      id,
      name: name.trim() || 'Projeto sem nome',
      notes: notes.trim() || undefined,
      createdAt: existing?.createdAt ?? new Date().toISOString(),
      lines,
      pricing: clonePricing(pricing),
    }
    upsertProject(project)
    if (isNew) {
      setNewProjectId(id)
      navigate(`/projetos/${id}`, { replace: true })
    }
  }

  function remove() {
    if (!projectId || isNew) return
    if (!confirm('Excluir este projeto?')) return
    deleteProject(projectId)
    navigate('/projetos')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link to="/projetos" className="text-sm font-medium text-amber-900 hover:underline">
          ← Projetos
        </Link>
        {!isNew ? (
          <button type="button" onClick={remove} className="text-sm font-medium text-red-700 hover:underline">
            Excluir projeto
          </button>
        ) : null}
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <h1 className="text-lg font-semibold text-stone-900">{isNew ? 'Novo projeto' : 'Editar projeto'}</h1>
        <div className="mt-4 grid gap-3">
          <label className="block">
            <span className="text-xs font-medium text-stone-600">Nome do projeto / modelo</span>
            <input
              className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm outline-none focus:border-amber-800 focus:bg-white focus:ring-2 focus:ring-amber-800/20"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Tote M linho cru"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-stone-600">Notas (opcional)</span>
            <textarea
              className="mt-1 min-h-20 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm outline-none focus:border-amber-800 focus:bg-white focus:ring-2 focus:ring-amber-800/20"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Cliente, referências…"
            />
          </label>
        </div>
        <button
          type="button"
          onClick={save}
          className="mt-4 min-h-11 w-full rounded-xl bg-amber-800 px-4 text-sm font-medium text-white hover:bg-amber-900 sm:w-auto"
        >
          Salvar projeto
        </button>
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

export function ProjectEditorPage() {
  const { projectId } = useParams()
  const { projects, pricingDefaults } = useAppState()
  const isNew = projectId === 'novo'
  const existing = !isNew && projectId ? projects.find((p) => p.id === projectId) : undefined

  if (!isNew && projectId && !existing) {
    return <Navigate to="/projetos" replace />
  }

  const key = isNew ? 'novo' : existing!.id

  return (
    <ProjectEditorBody key={key} isNew={isNew} existing={existing} pricingDefaults={pricingDefaults} />
  )
}
