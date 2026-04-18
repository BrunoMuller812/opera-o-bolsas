import type { CashFlowEntry, Material, PricingDefaults, Project } from './types'

const K = {
  materials: 'operacao-bolsas-materials-v1',
  defaults: 'operacao-bolsas-pricing-defaults-v1',
  projects: 'operacao-bolsas-projects-v1',
  cash: 'operacao-bolsas-cashflow-v1',
} as const

export const defaultPricingDefaults: PricingDefaults = {
  adminPct: 15,
  variablePct: 8,
  taxPct: 0,
  marginPct: 40,
}

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function loadMaterials(): Material[] {
  return readJSON<Material[]>(K.materials, [])
}

export function saveMaterials(m: Material[]) {
  localStorage.setItem(K.materials, JSON.stringify(m))
}

export function loadPricingDefaults(): PricingDefaults {
  const d = readJSON<Partial<PricingDefaults>>(K.defaults, {})
  return { ...defaultPricingDefaults, ...d }
}

export function savePricingDefaults(p: PricingDefaults) {
  localStorage.setItem(K.defaults, JSON.stringify(p))
}

export function loadProjects(): Project[] {
  return readJSON<Project[]>(K.projects, [])
}

export function saveProjects(p: Project[]) {
  localStorage.setItem(K.projects, JSON.stringify(p))
}

export function loadCashFlow(): CashFlowEntry[] {
  return readJSON<CashFlowEntry[]>(K.cash, [])
}

export function saveCashFlow(c: CashFlowEntry[]) {
  localStorage.setItem(K.cash, JSON.stringify(c))
}
