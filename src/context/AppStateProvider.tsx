import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { CashFlowEntry, Material, PricingDefaults, Project } from '../lib/types'
import {
  loadCashFlow,
  loadMaterials,
  loadPricingDefaults,
  loadProjects,
  saveCashFlow,
  saveMaterials,
  savePricingDefaults,
  saveProjects,
} from '../lib/storage'
import { AppStateContext } from './appStateContext'

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [materials, setMaterialsState] = useState<Material[]>(() => loadMaterials())
  const [pricingDefaults, setPricingDefaultsState] = useState<PricingDefaults>(() => loadPricingDefaults())
  const [projects, setProjectsState] = useState<Project[]>(() => loadProjects())
  const [cashFlow, setCashFlowState] = useState<CashFlowEntry[]>(() => loadCashFlow())

  useEffect(() => {
    saveMaterials(materials)
  }, [materials])

  useEffect(() => {
    savePricingDefaults(pricingDefaults)
  }, [pricingDefaults])

  useEffect(() => {
    saveProjects(projects)
  }, [projects])

  useEffect(() => {
    saveCashFlow(cashFlow)
  }, [cashFlow])

  const setMaterials = useCallback((m: Material[] | ((prev: Material[]) => Material[])) => {
    setMaterialsState(m)
  }, [])

  const setPricingDefaults = useCallback((p: PricingDefaults) => {
    setPricingDefaultsState(p)
  }, [])

  const setProjects = useCallback((p: Project[] | ((prev: Project[]) => Project[])) => {
    setProjectsState(p)
  }, [])

  const setCashFlow = useCallback((c: CashFlowEntry[] | ((prev: CashFlowEntry[]) => CashFlowEntry[])) => {
    setCashFlowState(c)
  }, [])

  const upsertProject = useCallback((project: Project) => {
    setProjectsState((prev) => {
      const i = prev.findIndex((x) => x.id === project.id)
      if (i === -1) return [project, ...prev]
      const next = [...prev]
      next[i] = project
      return next
    })
  }, [])

  const deleteProject = useCallback((id: string) => {
    setProjectsState((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const value = useMemo(
    () => ({
      materials,
      setMaterials,
      pricingDefaults,
      setPricingDefaults,
      projects,
      setProjects,
      cashFlow,
      setCashFlow,
      upsertProject,
      deleteProject,
    }),
    [
      materials,
      setMaterials,
      pricingDefaults,
      setPricingDefaults,
      projects,
      setProjects,
      cashFlow,
      setCashFlow,
      upsertProject,
      deleteProject,
    ],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}
