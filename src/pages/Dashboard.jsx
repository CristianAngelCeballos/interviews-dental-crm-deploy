import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'
import Navbar from '../components/Navbar.jsx'
import InterviewList from '../components/InterviewList.jsx'
import { exportAllToExcel } from '../lib/exportExcel.js'
import { PlusCircle, Search, Download, ClipboardCheck, Clock, List, Zap } from 'lucide-react'

function MetricCard({ icon: Icon, label, value, color }) {
  const colorMap = {
    slate: 'bg-slate-100 text-slate-600',
    brand: 'bg-brand-50 text-brand-700',
    amber: 'bg-amber-50 text-amber-700',
    rose: 'bg-rose-50 text-rose-700',
  }
  return (
    <div className="card p-4 flex items-center gap-3">
      <div className={`p-2.5 rounded-xl ${colorMap[color || 'slate']}`}>
        <Icon size={18} />
      </div>
      <div>
        <p className="text-2xl font-display font-bold text-slate-900">{value}</p>
        <p className="text-xs text-slate-500">{label}</p>
      </div>
    </div>
  )
}

function getTopPainWords(interviews) {
  const stopWords = new Set(['de', 'la', 'el', 'en', 'y', 'a', 'los', 'que', 'con', 'se', 'no', 'por', 'su', 'es', 'del', 'para'])
  const counts = {}
  interviews.forEach(iv => {
    const text = (iv.top_3_problems || '').toLowerCase()
    text.split(/[\s,.\-\/\\()!?;:]+/).forEach(w => {
      if (w.length >= 4 && !stopWords.has(w)) {
        counts[w] = (counts[w] || 0) + 1
      }
    })
  })
  return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([w]) => w)
}

export default function Dashboard() {
  const [interviews, setInterviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [deletingId, setDeletingId] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from('interviews')
        .select('*')
        .order('created_at', { ascending: false })
      setInterviews(data || [])
      setLoading(false)
    }
    load()
  }, [])

  async function handleDeleteInterview(interview) {
    const clinicName = interview.clinic_name || 'esta entrevista'
    const confirmed = window.confirm(`¿Eliminar "${clinicName}"? Esta acción no se puede deshacer.`)
    if (!confirmed) return

    setDeletingId(interview.id)
    setErrorMessage('')

    const { error } = await supabase
      .from('interviews')
      .delete()
      .eq('id', interview.id)

    if (error) {
      setErrorMessage('No se pudo eliminar la entrevista. Inténtalo de nuevo.')
      setDeletingId(null)
      return
    }

    setInterviews(current => current.filter(item => item.id !== interview.id))
    setDeletingId(null)
  }

  const filtered = interviews.filter(iv => {
    if (!search) return true
    const q = search.toLowerCase()
    return (
      (iv.clinic_name || '').toLowerCase().includes(q) ||
      (iv.city || '').toLowerCase().includes(q) ||
      (iv.interviewee_name || '').toLowerCase().includes(q)
    )
  })

  const completed = interviews.filter(iv => iv.status === 'completed').length
  const inProgress = interviews.length - completed
  const topWords = getTopPainWords(interviews)

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Page header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="font-display font-bold text-2xl text-slate-900">Entrevistas</h1>
            <p className="text-slate-500 text-sm mt-1">Validación de CRM para clínicas odontológicas</p>
          </div>
          <div className="flex items-center gap-2">
            {interviews.length > 0 && (
              <button
                onClick={() => exportAllToExcel(interviews)}
                className="btn-secondary"
              >
                <Download size={15} />
                <span className="hidden sm:inline">Exportar Excel</span>
              </button>
            )}
            <Link to="/nueva-entrevista" className="btn-primary">
              <PlusCircle size={16} />
              Nueva entrevista
            </Link>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          <MetricCard icon={List} label="Total entrevistas" value={interviews.length} color="slate" />
          <MetricCard icon={ClipboardCheck} label="Completadas" value={completed} color="brand" />
          <MetricCard icon={Clock} label="En progreso" value={inProgress} color="amber" />
          <div className="card p-4 col-span-2 lg:col-span-1">
            <div className="flex items-start gap-2">
              <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600">
                <Zap size={18} />
              </div>
              <div>
                <p className="text-xs text-slate-500">Top dolores</p>
                {topWords.length > 0 ? (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {topWords.map(w => (
                      <span key={w} className="text-xs px-1.5 py-0.5 bg-rose-50 text-rose-700 border border-rose-100 rounded-md font-medium">
                        {w}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-400 font-medium">Sin datos</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por clínica, ciudad o entrevistado..."
            className="input-base pl-9"
          />
        </div>
        {errorMessage && (
          <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">
            {errorMessage}
          </div>
        )}

        {/* List */}
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-slate-500">Cargando entrevistas...</span>
            </div>
          </div>
        ) : (
          <InterviewList
            interviews={filtered}
            deletingId={deletingId}
            onDelete={handleDeleteInterview}
          />
        )}
      </div>
    </div>
  )
}
