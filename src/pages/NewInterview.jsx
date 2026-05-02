import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import InterviewForm from '../components/InterviewForm.jsx'

export default function NewInterview() {
  const navigate = useNavigate()
  const [savedId, setSavedId] = useState(null)

  function handleSaved(data) {
    if (!savedId) {
      setSavedId(data.id)
      // Redirect to edit page so subsequent saves update instead of insert
      navigate(`/entrevista/${data.id}/editar`, { replace: true })
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h1 className="font-display font-bold text-2xl text-slate-900">Nueva entrevista</h1>
          <p className="text-slate-500 text-sm mt-1">Completa las secciones mientras hablas con el cliente</p>
        </div>
        <InterviewForm onSaved={handleSaved} />
      </div>
    </div>
  )
}
