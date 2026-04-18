import { createContext } from 'react'
import type { CashFlowEntry, Material, PricingDefaults, Project } from '../lib/types'

export type AppState = {
  materials: Material[]
  setMaterials: (m: Material[] | ((prev: Material[]) => Material[])) => void
  pricingDefaults: PricingDefaults
  setPricingDefaults: (p: PricingDefaults) => void
  projects: Project[]
  setProjects: (p: Project[] | ((prev: Project[]) => Project[])) => void
  cashFlow: CashFlowEntry[]
  setCashFlow: (c: CashFlowEntry[] | ((prev: CashFlowEntry[]) => CashFlowEntry[])) => void
  upsertProject: (project: Project) => void
  deleteProject: (id: string) => void
}

export const AppStateContext = createContext<AppState | null>(null)
