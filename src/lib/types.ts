export type Material = {
  id: string
  name: string
  unit: string
  pricePerUnit: number
  notes?: string
  updatedAt: string
}

export type PricingDefaults = {
  adminPct: number
  variablePct: number
  taxPct: number
  marginPct: number
}

export type ProjectMaterialLine = {
  id: string
  materialId?: string
  name: string
  quantity: number
  unitPrice: number
}

export type Project = {
  id: string
  name: string
  createdAt: string
  notes?: string
  lines: ProjectMaterialLine[]
  pricing: PricingDefaults
}

export type CashFlowEntry = {
  id: string
  type: 'income' | 'expense'
  amount: number
  date: string
  category: string
  description: string
}
