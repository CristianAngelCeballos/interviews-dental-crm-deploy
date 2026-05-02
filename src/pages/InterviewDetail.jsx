import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'
import Navbar from '../components/Navbar.jsx'
import InterviewDetailComponent from '../components/InterviewDetail.jsx'

export default function InterviewDetailPage() {
  const { id } = useParams()
  const [interview, setInterview] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from('interviews')
        .select('*')
        .eq('id', id)
        .single()
      setInterview(data)
      setLoading(false)
    }
    load()
  }, [id])

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="no-print">
        <Navbar />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : interview ? (
          <InterviewDetailComponent interview={interview} />
        ) : (
          <div className="text-center py-24">
            <p className="text-slate-500">Entrevista no encontrada</p>
          </div>
        )}
      </div>
    </div>
  )
}
