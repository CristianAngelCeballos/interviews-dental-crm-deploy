import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import Navbar from '../components/Navbar.jsx'
import InsightsDashboard from '../components/InsightsDashboard.jsx'
import { exportAllToExcel } from '../lib/exportExcel.js'
import { Download } from 'lucide-react'

export default function Insights() {
  const [interviews, setInterviews] = useState([])
  const [loading, setLoading] = useState(true)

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

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="font-display font-bold text-2xl text-slate-900">Insights</h1>
            <p className="text-slate-500 text-sm mt-1">
              Análisis agregado de {interviews.length} entrevista{interviews.length !== 1 ? 's' : ''}
            </p>
          </div>
          {interviews.length > 0 && (
            <button
              onClick={() => exportAllToExcel(interviews)}
              className="btn-secondary"
            >
              <Download size={15} />
              Exportar Excel
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-slate-500">Cargando datos...</span>
            </div>
          </div>
        ) : (
          <InsightsDashboard interviews={interviews} />
        )}
      </div>
    </div>
  )
}
