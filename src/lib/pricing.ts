import type { PricingDefaults, ProjectMaterialLine } from './types'

export type PricingBreakdown = {
  directCost: number
  adminAmount: number
  afterAdmin: number
  variableAmount: number
  totalCost: number
  priceBeforeTax: number
  taxAmount: number
  suggestedPrice: number
}

export function computePricing(
  lines: Pick<ProjectMaterialLine, 'quantity' | 'unitPrice'>[],
  p: PricingDefaults,
): PricingBreakdown {
  const directCost = lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0)
  const adminAmount = directCost * (p.adminPct / 100)
  const afterAdmin = directCost + adminAmount
  const variableAmount = afterAdmin * (p.variablePct / 100)
  const totalCost = afterAdmin + variableAmount
  const priceBeforeTax = totalCost * (1 + p.marginPct / 100)
  const taxAmount = priceBeforeTax * (p.taxPct / 100)
  const suggestedPrice = priceBeforeTax + taxAmount
  return {
    directCost,
    adminAmount,
    afterAdmin,
    variableAmount,
    totalCost,
    priceBeforeTax,
    taxAmount,
    suggestedPrice,
  }
}
