import { Link, useLocation } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'
import { ClipboardList, BarChart2, PlusCircle, LogOut } from 'lucide-react'

export default function Navbar() {
  const location = useLocation()

  async function handleLogout() {
    await supabase.auth.signOut()
  }

  const links = [
    { to: '/', label: 'Entrevistas', icon: ClipboardList },
    { to: '/insights', label: 'Insights', icon: BarChart2 },
  ]

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-700 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <span className="font-display font-bold text-slate-900 text-base hidden sm:block">Dental CRM</span>
          </Link>

          {/* Nav links */}
          <nav className="flex items-center gap-1">
            {links.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === to
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                <Icon size={15} />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}

            <Link
              to="/nueva-entrevista"
              className="flex items-center gap-2 ml-2 px-3 py-2 rounded-lg text-sm font-medium
                         bg-brand-700 text-white hover:bg-brand-800 transition-all"
            >
              <PlusCircle size={15} />
              <span className="hidden sm:inline">Nueva</span>
            </Link>

            <button
              onClick={handleLogout}
              className="ml-1 p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
              title="Cerrar sesión"
            >
              <LogOut size={16} />
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}
