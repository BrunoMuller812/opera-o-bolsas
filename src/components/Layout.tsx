import { NavLink, Outlet } from 'react-router-dom'

const nav = [
  { to: '/', label: 'Início', end: true },
  { to: '/projetos', label: 'Projetos', end: false },
  { to: '/calculadora', label: 'Calc.', end: false },
  { to: '/materiais', label: 'Materiais', end: false },
  { to: '/fluxo', label: 'Fluxo', end: false },
] as const

function NavItem({ to, label, end }: { to: string; label: string; end?: boolean }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 px-1 text-xs font-medium transition-colors ${
          isActive ? 'text-amber-900' : 'text-stone-500 hover:text-stone-800'
        }`
      }
    >
      <span className="truncate">{label}</span>
    </NavLink>
  )
}

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))]">
      <header className="sticky top-0 z-10 border-b border-stone-200/80 bg-stone-50/95 px-4 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-base font-semibold tracking-tight text-stone-900">Operação Bolsas</p>
            <p className="truncate text-xs text-stone-500">Produtora · administradora</p>
          </div>
          <NavLink
            to="/precificacao"
            className={({ isActive }) =>
              `shrink-0 rounded-full border px-3 py-2 text-xs font-medium transition-colors ${
                isActive
                  ? 'border-amber-800 bg-amber-100 text-amber-950'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
              }`
            }
          >
            Precificação
          </NavLink>
        </div>
      </header>

      <main className="mx-auto w-full max-w-lg flex-1 px-4 py-4">
        <Outlet />
      </main>

      <nav
        className="fixed bottom-0 left-0 right-0 z-10 border-t border-stone-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md"
        aria-label="Principal"
      >
        <div className="mx-auto flex max-w-lg">
          {nav.map((item) => (
            <NavItem key={item.to} {...item} />
          ))}
        </div>
      </nav>
    </div>
  )
}
