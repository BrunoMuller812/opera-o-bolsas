import { useState } from 'react'
import { useAppState } from '../context/useAppState'
import { formatBRL } from '../lib/format'
import { newId } from '../lib/id'
import type { Material } from '../lib/types'

function emptyForm(): Omit<Material, 'id' | 'updatedAt'> {
  return { name: '', unit: 'un', pricePerUnit: 0, notes: '' }
}

export function MaterialsPage() {
  const { materials, setMaterials } = useAppState()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)

  function startNew() {
    setEditingId(null)
    setForm(emptyForm())
  }

  function startEdit(m: Material) {
    setEditingId(m.id)
    setForm({
      name: m.name,
      unit: m.unit,
      pricePerUnit: m.pricePerUnit,
      notes: m.notes ?? '',
    })
  }

  function saveMaterial(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim()) return
    const now = new Date().toISOString()
    if (editingId) {
      setMaterials((prev) =>
        prev.map((m) =>
          m.id === editingId
            ? { ...m, ...form, name: form.name.trim(), notes: form.notes?.trim() || undefined, updatedAt: now }
            : m,
        ),
      )
    } else {
      const m: Material = {
        id: newId(),
        name: form.name.trim(),
        unit: form.unit.trim() || 'un',
        pricePerUnit: Number(form.pricePerUnit) || 0,
        notes: form.notes?.trim() || undefined,
        updatedAt: now,
      }
      setMaterials((prev) => [m, ...prev])
    }
    startNew()
  }

  function remove(id: string) {
    if (!confirm('Excluir este material da biblioteca?')) return
    setMaterials((prev) => prev.filter((m) => m.id !== id))
    if (editingId === id) startNew()
  }

  const sorted = [...materials].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-stone-900">Biblioteca de materiais</h1>
        <p className="mt-1 text-sm text-stone-600">
          Preços unitários usados na calculadora e nos projetos (atualize quando comprar de novo).
        </p>
      </div>

      <form
        onSubmit={saveMaterial}
        className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
      >
        <h2 className="text-sm font-semibold text-stone-800">{editingId ? 'Editar material' : 'Novo material'}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block sm:col-span-2">
            <span className="text-xs font-medium text-stone-600">Nome</span>
            <input
              className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm outline-none ring-amber-800/20 focus:border-amber-800 focus:bg-white focus:ring-2"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Ex.: Couro sintético preto"
              required
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-stone-600">Unidade</span>
            <input
              className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm outline-none ring-amber-800/20 focus:border-amber-800 focus:bg-white focus:ring-2"
              value={form.unit}
              onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))}
              placeholder="m, un, kg…"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-stone-600">Preço por unidade (R$)</span>
            <input
              type="number"
              inputMode="decimal"
              min={0}
              step="0.01"
              className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm outline-none ring-amber-800/20 focus:border-amber-800 focus:bg-white focus:ring-2"
              value={form.pricePerUnit || ''}
              onChange={(e) => setForm((f) => ({ ...f, pricePerUnit: parseFloat(e.target.value) || 0 }))}
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-xs font-medium text-stone-600">Observações (opcional)</span>
            <input
              className="mt-1 w-full min-h-11 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm outline-none ring-amber-800/20 focus:border-amber-800 focus:bg-white focus:ring-2"
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
              placeholder="Fornecedor, lote…"
            />
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="min-h-11 rounded-xl bg-amber-800 px-4 text-sm font-medium text-white hover:bg-amber-900"
          >
            {editingId ? 'Salvar alterações' : 'Adicionar'}
          </button>
          {editingId ? (
            <button
              type="button"
              onClick={startNew}
              className="min-h-11 rounded-xl border border-stone-200 bg-white px-4 text-sm font-medium text-stone-800 hover:border-stone-300"
            >
              Cancelar
            </button>
          ) : null}
        </div>
      </form>

      <section>
        <h2 className="text-sm font-semibold text-stone-800">Cadastrados ({sorted.length})</h2>
        <ul className="mt-3 space-y-2">
          {sorted.length === 0 ? (
            <li className="rounded-2xl border border-dashed border-stone-200 bg-white/50 px-4 py-8 text-center text-sm text-stone-500">
              Nenhum material ainda. Adicione o primeiro acima.
            </li>
          ) : (
            sorted.map((m) => (
              <li
                key={m.id}
                className="flex flex-col gap-2 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="font-medium text-stone-900">{m.name}</p>
                  <p className="text-sm text-stone-600">
                    {formatBRL(m.pricePerUnit)} / {m.unit}
                    {m.notes ? <span className="text-stone-400"> · {m.notes}</span> : null}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(m)}
                    className="min-h-10 rounded-xl border border-stone-200 px-3 text-sm font-medium text-stone-800 hover:border-stone-300"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(m.id)}
                    className="min-h-10 rounded-xl border border-red-200 bg-red-50 px-3 text-sm font-medium text-red-800 hover:bg-red-100"
                  >
                    Excluir
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  )
}
