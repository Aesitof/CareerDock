import { BriefcaseBusiness, SquareKanban, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import ThemeSwitch from './ThemeSwitch'

// Pages read showToast with useOutletContext().
export default function DashboardLayout() {
  const [toast, setToast] = useState(null)
  const showToast = (message) => setToast({ message })

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 5000)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <img src="/logo-mark.png" alt="" />
          <span>CareerDock</span>
        </div>
        <nav aria-label="Main">
          <NavLink to="/applications" className="nav-link" aria-label="Applications">
            <BriefcaseBusiness size={18} aria-hidden="true" />
            <span>Applications</span>
          </NavLink>
          <NavLink to="/board" className="nav-link" aria-label="Kanban board">
            <SquareKanban size={18} aria-hidden="true" />
            <span>Kanban board</span>
          </NavLink>
        </nav>
        <ThemeSwitch />
      </aside>
      <main className="content">
        <Outlet context={{ showToast }} />
      </main>
      <div className="toast-region" role="status">
        {toast && (
          <div className="toast">
            <span>{toast.message}</span>
            <button type="button" aria-label="Dismiss notification" onClick={() => setToast(null)}>
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
