import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Printer, Edit2, Download, ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { exportSingleToExcel } from '../lib/exportExcel.js'

function Section({ title, icon, children }) {
  const hasContent = Array.isArray(children)
    ? children.some(Boolean)
    : Boolean(children)
  if (!hasContent) return null
  return (
    <div className="section-card print:shadow-none print:border-gray-300">
      <h3 className="font-display font-bold text-slate-800 text-base mb-4 flex items-center gap-2 pb-3 border-b border-slate-100">
        <span>{icon}</span>{title}
      </h3>
      <dl className="space-y-3">{children}</dl>
    </div>
  )
}

function Row({ label, value }) {
  if (value === null || value === undefined) return null
  const display = Array.isArray(value) ? value.join(', ') : String(value)
  if (!display.trim()) return null
  return (
    <div className="grid grid-cols-5 gap-2">
      <dt className="col-span-2 text-sm text-slate-500">{label}</dt>
      <dd className="col-span-3 text-sm font-medium text-slate-800 whitespace-pre-wrap">{display}</dd>
    </div>
  )
}

function ScaleRow({ label, value }) {
  if (!value) return null
  return (
    <div className="grid grid-cols-5 gap-2 items-center">
      <dt className="col-span-2 text-sm text-slate-500">{label}</dt>
      <dd className="col-span-3 flex items-center gap-2">
        <div className="flex gap-1">
          {[1,2,3,4,5].map(n => (
            <div key={n} className={`w-6 h-6 rounded flex items-center justify-center text-xs font-semibold ${n <= value ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-400'}`}>{n}</div>
          ))}
        </div>
        <span className="text-sm font-medium text-slate-700">{value}/5</span>
      </dd>
    </div>
  )
}

export default function InterviewDetail({ interview }) {
  const navigate = useNavigate()
  if (!interview) return null

  const dateStr = interview.interview_date
    ? format(new Date(interview.interview_date + 'T12:00:00'), "d 'de' MMMM yyyy", { locale: es })
    : '—'

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 no-print">
        <button onClick={() => navigate(-1)} className="btn-ghost"><ArrowLeft size={16} />Volver</button>
        <div className="flex items-center gap-2">
          <button onClick={() => exportSingleToExcel(interview)} className="btn-secondary"><Download size={15} />Exportar Excel</button>
          <button onClick={() => window.print()} className="btn-secondary"><Printer size={15} />Imprimir / PDF</button>
          <Link to={`/entrevista/${interview.id}/editar`} className="btn-primary"><Edit2 size={15} />Editar</Link>
        </div>
      </div>

      {/* Título */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <h1 className="font-display font-bold text-2xl text-slate-900">{interview.clinic_name || 'Clínica sin nombre'}</h1>
          <span className={interview.status === 'completed' ? 'badge-complete' : 'badge-pending'}>
            {interview.status === 'completed' ? '✓ Completa' : '● Pendiente'}
          </span>
        </div>
        <p className="text-slate-500 text-sm">{interview.city} • {dateStr}</p>
      </div>

      {/* KPIs rápidos */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {interview.pain_level && (
          <div className="card p-4 text-center">
            <p className="text-xs text-slate-400 mb-1">Dolor</p>
            <p className="text-3xl font-display font-bold text-rose-600">{interview.pain_level}<span className="text-sm text-slate-400">/5</span></p>
          </div>
        )}
        {interview.interest_level && (
          <div className="card p-4 text-center">
            <p className="text-xs text-slate-400 mb-1">Interés</p>
            <p className="text-3xl font-display font-bold text-brand-600">{interview.interest_level}<span className="text-sm text-slate-400">/5</span></p>
          </div>
        )}
        {interview.good_potential_client && (
          <div className="card p-4 text-center">
            <p className="text-xs text-slate-400 mb-1">¿Buen cliente?</p>
            <p className={`text-xl font-display font-bold ${interview.good_potential_client === 'Sí' ? 'text-brand-600' : interview.good_potential_client === 'No' ? 'text-rose-600' : 'text-amber-600'}`}>{interview.good_potential_client}</p>
          </div>
        )}
        {interview.willingness_to_pay && (
          <div className="card p-4 text-center">
            <p className="text-xs text-slate-400 mb-1">WTP</p>
            <p className="text-xs font-bold text-slate-700 leading-tight">{interview.willingness_to_pay}</p>
          </div>
        )}
      </div>

      {/* Si tiene funcionalidad de mayor valor, destacar */}
      {interview.best_crm_feature && (
        <div className="bg-brand-50 border border-brand-200 rounded-xl px-5 py-4 mb-4">
          <p className="text-xs font-semibold text-brand-600 uppercase tracking-wide mb-1">Funcionalidad de mayor valor para esta clínica</p>
          <p className="text-slate-800 text-sm font-medium">{interview.best_crm_feature}</p>
        </div>
      )}

      {/* Top 3 problemas destacados */}
      {interview.top_3_problems && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 mb-6">
          <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-2">⚡ 3 problemas principales</p>
          <p className="text-slate-800 text-sm whitespace-pre-wrap">{interview.top_3_problems}</p>
        </div>
      )}

      <div className="space-y-4">
        <Section title="Datos de la Clínica" icon="🏥">
          <Row label="Clínica" value={interview.clinic_name} />
          <Row label="Entrevistado" value={interview.interviewee_name} />
          <Row label="Cargo" value={interview.interviewee_role} />
          <Row label="Ciudad" value={interview.city} />
          <Row label="Fecha" value={dateStr} />
          <Row label="Nº doctores" value={interview.num_doctors} />
          <Row label="Nº sillas" value={interview.num_chairs} />
          <Row label="Años operando" value={interview.years_operating} />
          <Row label="Especialidades" value={interview.specialty_types} />
          <Row label="Canales adquisición" value={interview.patient_channels} />
        </Section>

        <Section title="Comunicación con Pacientes" icon="💬">
          <Row label="Canales usados" value={interview.contact_channels_used} />
          <Row label="Contactos por día" value={interview.daily_messages} />
          <Row label="Quién responde" value={interview.who_responds} />
          <Row label="Horario de atención" value={interview.response_schedule} />
          <Row label="Fuera de horario" value={interview.after_hours_behavior} />
          <Row label="¿Perdieron pacientes?" value={interview.lost_patients_contact} />
          <Row label="Dolor principal en comunicación" value={interview.contact_main_pain} />
          <Row label="¿Centralizan conversaciones?" value={interview.organizes_conversations} />
          <Row label="¿Cómo centralizan?" value={interview.organizes_conversations_how} />
        </Section>

        <Section title="Agenda y Citas" icon="📅">
          <Row label="Gestión de citas" value={interview.appointment_management} />
          <Row label="Citas sin registrar" value={interview.unregistered_appointments} />
          <Row label="No-shows/semana" value={interview.weekly_noshows} />
          <Row label="Envían recordatorios" value={interview.sends_reminders} />
          <Row label="Método recordatorio" value={interview.reminder_method} />
          <Row label="Tiempo antes" value={interview.reminder_timing} />
          <ScaleRow label="Dificultad cancelaciones" value={interview.cancellation_difficulty} />
          <Row label="% agenda en consultorio" value={interview.recurring_patient_share} />
          <Row label="Seguimiento recurrentes" value={interview.recurring_followup_method} />
          <Row label="Proceso no-show recurrente" value={interview.in_clinic_booking_process} />
        </Section>

        <Section title="Historial Clínico y Pacientes" icon="🗂️">
          <Row label="Gestión de historial" value={interview.clinical_record_mgmt} />
          <Row label="Datos que guardan" value={interview.patient_data_stored} />
          <Row label="Base de pacientes" value={interview.has_patient_database} />
          <Row label="Total pacientes activos" value={interview.total_active_patients} />
          <Row label="Reactivación de inactivos" value={interview.reactivation_practice} />
          <Row label="Umbral de inactividad" value={interview.patient_inactive_threshold} />
          <Row label="Seguimiento planes de tratamiento" value={interview.treatment_plan_tracking} />
        </Section>

        <Section title="Pagos y Finanzas" icon="💰">
          <Row label="Medios de pago" value={interview.payment_methods_accepted} />
          <Row label="Control de pagos" value={interview.payment_tracking} />
          <Row label="Cuotas" value={interview.installment_plans} />
          <Row label="Seguimiento cuotas/mora" value={interview.debt_followup} />
          <Row label="Problemas con pagos" value={interview.payment_problems} />
          <Row label="Ingreso mensual aprox." value={interview.monthly_revenue_range} />
        </Section>

        <Section title="IA y Automatización" icon="🤖">
          <Row label="Familiaridad con automatización" value={interview.automation_awareness} />
          <Row label="¿Usaría CRM con IA?" value={interview.would_use_tool} />
          <Row label="Funcionalidades de interés" value={interview.features_interest} />
          <Row label="Pagan por software" value={interview.pays_for_software} />
          <Row label="Software actual" value={interview.software_details} />
          <Row label="Apertura a nueva herramienta" value={interview.openness_to_adoption} />
          <Row label="Requisitos adopción" value={interview.adoption_requirements} />
          <Row label="Disposición a pagar" value={interview.willingness_to_pay} />
          <Row label="¿Quién decide?" value={interview.decision_maker} />
        </Section>

        <Section title="Dolores y Problemas" icon="⚡">
          <Row label="Perdieron pacientes (comunicación)" value={interview.lost_patients_communication} />
          <Row label="Frecuencia de pérdida" value={interview.lost_patients_frequency} />
          <Row label="Actividad que consume más tiempo" value={interview.time_wasting_activity} />
          <Row label="Seguimiento comercial" value={interview.commercial_followup} />
          <Row label="Cómo hacen seguimiento comercial" value={interview.commercial_followup_how} />
          <Row label="Han intentado software" value={interview.tried_software} />
          <Row label="Software intentado / por qué lo dejaron" value={interview.tried_software_details} />
          <ScaleRow label="Satisfacción comunicación" value={interview.communication_satisfaction} />
          <ScaleRow label="Satisfacción operación general" value={interview.ops_satisfaction} />
        </Section>

        <Section title="Cierre y Notas" icon="✅">
          <ScaleRow label="Dolor percibido (interno)" value={interview.pain_level} />
          <ScaleRow label="Interés percibido (interno)" value={interview.interest_level} />
          <Row label="¿Buen cliente potencial?" value={interview.good_potential_client} />
          <Row label="Funcionalidad de mayor valor" value={interview.best_crm_feature} />
          <Row label="¿Aceptó seguimiento?" value={interview.accepted_followup} />
          <Row label="Contacto" value={interview.followup_contact} />
          <Row label="Notas adicionales" value={interview.additional_notes} />
        </Section>
      </div>
    </div>
  )
}
