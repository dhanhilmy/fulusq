import { NavLink, Outlet } from 'react-router'
import { navItems } from './navItems'

/**
 * The app shell: a sidebar (a top bar on small screens) plus the current page.
 * <Outlet /> is where React Router renders the page matching the URL.
 */
export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 md:flex-row">
      <aside className="border-b border-slate-200 bg-white md:w-56 md:shrink-0 md:border-r md:border-b-0">
        <div className="px-4 py-4 text-lg font-bold text-emerald-700">FulusQ</div>
        <nav aria-label="Main">
          <ul className="flex gap-1 overflow-x-auto px-2 pb-2 md:flex-col md:pb-0">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  // `end` makes "/" active only on the dashboard, not on every page.
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-2 text-sm whitespace-nowrap ${
                      isActive
                        ? 'bg-emerald-50 font-medium text-emerald-800'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-10">
        <Outlet />
      </main>
    </div>
  )
}
