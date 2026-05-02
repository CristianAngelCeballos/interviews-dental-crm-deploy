import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'
import Navbar from '../components/Navbar.jsx'
import InterviewForm from '../components/InterviewForm.jsx'

export default function EditInterview() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [interview, setInterview] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('interviews')
        .select('*')
        .eq('id', id)
        .single()
      if (error || !data) {
        setNotFound(true)
      } else {
        setInterview(data)
      }
      setLoading(false)
    }
    load()
  }, [id])

  function handleSaved(data) {
    if (data.status === 'completed') {
      navigate(`/entrevista/${id}`)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="flex items-center justify-center py-24">
          <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="text-center py-24">
          <p className="text-slate-500">Entrevista no encontrada</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h1 className="font-display font-bold text-2xl text-slate-900">
            Editar: {interview.clinic_name || 'Entrevista'}
          </h1>
          <p className="text-slate-500 text-sm mt-1">Los cambios se guardan en Supabase</p>
        </div>
        <InterviewForm
          initialData={interview}
          interviewId={id}
          onSaved={handleSaved}
        />
      </div>
    </div>
  )
}
