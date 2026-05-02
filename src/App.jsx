import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase.js'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import NewInterview from './pages/NewInterview.jsx'
import EditInterview from './pages/EditInterview.jsx'
import InterviewDetail from './pages/InterviewDetail.jsx'
import Insights from './pages/Insights.jsx'

function ProtectedRoute({ session, children }) {
  if (!session) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  const [session, setSession] = useState(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    return () => subscription.unsubscribe()
  }, [])

  if (session === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-slate-500 font-medium">Cargando...</span>
        </div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={session ? <Navigate to="/" replace /> : <Login />} />
        <Route path="/" element={
          <ProtectedRoute session={session}>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/nueva-entrevista" element={
          <ProtectedRoute session={session}>
            <NewInterview />
          </ProtectedRoute>
        } />
        <Route path="/entrevista/:id" element={
          <ProtectedRoute session={session}>
            <InterviewDetail />
          </ProtectedRoute>
        } />
        <Route path="/entrevista/:id/editar" element={
          <ProtectedRoute session={session}>
            <EditInterview />
          </ProtectedRoute>
        } />
        <Route path="/insights" element={
          <ProtectedRoute session={session}>
            <Insights />
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
