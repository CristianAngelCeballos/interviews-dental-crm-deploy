import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { MapPin, Calendar, User2, ChevronRight, Trash2 } from 'lucide-react'

function getProgress(interview) {
  const sections = [
    // Section 1
    ['clinic_name', 'interviewee_name', 'interviewee_role', 'city', 'num_doctors', 'num_chairs', 'years_operating'],
    // Section 2
    ['uses_whatsapp', 'whatsapp_type', 'daily_messages', 'who_responds', 'lost_patients_whatsapp'],
    // Section 3
    ['appointment_management', 'unregistered_appointments', 'weekly_noshows', 'sends_reminders', 'cancellation_difficulty'],
    // Section 4
    ['top_3_problems', 'lost_patients_communication', 'communication_satisfaction'],
    // Section 5
    ['openness_to_adoption', 'would_use_tool', 'willingness_to_pay', 'decision_maker'],
    // Section 6
    ['pain_level', 'interest_level', 'good_potential_client'],
  ]

  let filled = 0
  let total = 0
  sections.forEach(fields => {
    fields.forEach(f => {
      total++
      const val = interview[f]
      if (val !== null && val !== undefined && val !== '' && !(Array.isArray(val) && val.length === 0)) {
        filled++
      }
    })
  })
  return Math.round((filled / total) * 100)
}

export default function InterviewList({ interviews, deletingId = null, onDelete }) {
  if (interviews.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-4xl mb-3">📋</div>
        <p className="text-slate-500 font-medium">No hay entrevistas aún</p>
        <p className="text-slate-400 text-sm mt-1">Crea tu primera entrevista con el botón de arriba</p>
      </div>
    )
  }

  return (
    <div className="grid gap-3">
      {interviews.map(interview => {
        const progress = getProgress(interview)
        const isComplete = interview.status === 'completed' || progress === 100
        const isDeleting = deletingId === interview.id

        return (
          <div
            key={interview.id}
            className="card p-4 hover:shadow-md hover:border-slate-300 transition-all duration-150 group"
          >
            <div className="flex items-start justify-between gap-4">
              <Link to={`/entrevista/${interview.id}`} className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-slate-900 text-base truncate group-hover:text-brand-700 transition-colors">
                    {interview.clinic_name || 'Clínica sin nombre'}
                  </h3>
                  <span className={isComplete ? 'badge-complete' : 'badge-pending'}>
                    {isComplete ? '✓ Completa' : '● Pendiente'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1.5">
                  {interview.interviewee_name && (
                    <span className="flex items-center gap-1">
                      <User2 size={11} />
                      {interview.interviewee_name}
                    </span>
                  )}
                  {interview.city && (
                    <span className="flex items-center gap-1">
                      <MapPin size={11} />
                      {interview.city}
                    </span>
                  )}
                  {interview.interview_date && (
                    <span className="flex items-center gap-1">
                      <Calendar size={11} />
                      {format(new Date(interview.interview_date + 'T12:00:00'), "d MMM yyyy", { locale: es })}
                    </span>
                  )}
                  {interview.pain_level && (
                    <span className="flex items-center gap-1 font-medium text-rose-600">
                      ⚡ Dolor: {interview.pain_level}/5
                    </span>
                  )}
                  {interview.interest_level && (
                    <span className="flex items-center gap-1 font-medium text-brand-600">
                      ✦ Interés: {interview.interest_level}/5
                    </span>
                  )}
                </div>

                {/* Progress bar */}
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${isComplete ? 'bg-brand-500' : 'bg-amber-400'}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 font-mono w-8 text-right">{progress}%</span>
                </div>
              </Link>

              <div className="flex items-center gap-2 flex-shrink-0">
                {onDelete && (
                  <button
                    type="button"
                    onClick={() => onDelete(interview)}
                    disabled={isDeleting}
                    aria-label={`Eliminar ${interview.clinic_name || 'entrevista'}`}
                    title="Eliminar entrevista"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rose-100 text-rose-600 transition-all duration-150 hover:border-rose-200 hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-200 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isDeleting ? (
                      <span className="h-4 w-4 rounded-full border-2 border-rose-500 border-t-transparent animate-spin" />
                    ) : (
                      <Trash2 size={15} />
                    )}
                  </button>
                )}
                <Link
                  to={`/entrevista/${interview.id}`}
                  aria-label={`Ver ${interview.clinic_name || 'entrevista'}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-slate-50 hover:text-brand-500"
                >
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
