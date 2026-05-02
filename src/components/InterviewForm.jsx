import { useState, useCallback } from 'react'
import { Check, AlertCircle, Loader2, ChevronLeft, ChevronRight, Save } from 'lucide-react'
import { supabase } from '../lib/supabase.js'
import {
  SECTIONS, DEFAULT_FORM_DATA,
  INTERVIEWEE_ROLES, NUM_DOCTORS, NUM_CHAIRS, YEARS_OPERATING,
  PATIENT_CHANNELS, SPECIALTY_TYPES,
  CONTACT_CHANNELS_USED, DAILY_MESSAGES, WHO_RESPONDS, AFTER_HOURS,
  LOST_PATIENTS_CONTACT, CONTACT_MAIN_PAIN,
  APPOINTMENT_MGMT, UNREGISTERED_FREQ, WEEKLY_NOSHOWS,
  SENDS_REMINDERS, REMINDER_METHODS,
  RECURRING_PATIENT_SHARE, RECURRING_FOLLOWUP_METHOD,
  CLINICAL_RECORD_MGMT, PATIENT_DATA_STORED,
  REACTIVATION_PRACTICE, PATIENT_INACTIVE_THRESHOLD,
  PAYMENT_METHODS_ACCEPTED, PAYMENT_TRACKING, PAYMENT_PROBLEMS, MONTHLY_REVENUE_RANGE,
  AUTOMATION_AWARENESS, FEATURES_INTEREST,
  OPENNESS_ADOPTION, WOULD_USE_TOOL, WILLINGNESS_TO_PAY, DECISION_MAKERS,
  LOST_PATIENTS_COMM, GOOD_CLIENT,
} from '../lib/constants.js'

// ─── Primitivos ───────────────────────────────────────────────────────────────

function Field({ num, label, required, children, hint, highlight }) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-start gap-2">
        <span className="flex-shrink-0 w-6 h-6 rounded-md bg-slate-100 text-slate-500 text-xs font-mono font-semibold flex items-center justify-center mt-0.5">
          {num}
        </span>
        <span className={`text-sm font-medium ${highlight ? 'text-brand-800' : 'text-slate-700'}`}>
          {label}{required && <span className="text-rose-400 ml-1">*</span>}
        </span>
      </label>
      {hint && (
        <p className={`text-xs pl-8 ${highlight ? 'text-brand-600 font-medium' : 'text-slate-400'}`}>{hint}</p>
      )}
      <div className="pl-8">{children}</div>
    </div>
  )
}

function RadioGroup({ options, value, onChange, cols = 2 }) {
  const gc = cols === 1 ? 'grid-cols-1' : cols === 3 ? 'grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
  return (
    <div className={`grid gap-2 ${gc}`}>
      {options.map(opt => (
        <button key={opt} type="button" onClick={() => onChange(opt)}
          className={`radio-option text-left text-sm ${value === opt ? 'selected' : ''}`}>
          <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${value === opt ? 'border-brand-600 bg-brand-600' : 'border-slate-300'}`}>
            {value === opt && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
          </div>
          <span className="text-slate-700">{opt}</span>
        </button>
      ))}
    </div>
  )
}

function MultiSelect({ options, value = [], onChange, cols = 2 }) {
  const toggle = opt => onChange(value.includes(opt) ? value.filter(v => v !== opt) : [...value, opt])
  const gc = cols === 1 ? 'grid-cols-1' : cols === 3 ? 'grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
  return (
    <div className={`grid gap-2 ${gc}`}>
      {options.map(opt => (
        <button key={opt} type="button" onClick={() => toggle(opt)}
          className={`checkbox-option text-left text-sm ${value.includes(opt) ? 'selected' : ''}`}>
          <div className={`w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all ${value.includes(opt) ? 'border-brand-600 bg-brand-600' : 'border-slate-300'}`}>
            {value.includes(opt) && <Check size={10} className="text-white" strokeWidth={3} />}
          </div>
          <span className="text-slate-700">{opt}</span>
        </button>
      ))}
    </div>
  )
}

function ScaleInput({ value, onChange, min = 1, max = 5, leftLabel, rightLabel }) {
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        {Array.from({ length: max - min + 1 }, (_, i) => i + min).map(n => (
          <button key={n} type="button" onClick={() => onChange(n)} className={`scale-btn ${value === n ? 'selected' : ''}`}>{n}</button>
        ))}
      </div>
      {(leftLabel || rightLabel) && (
        <div className="flex justify-between text-xs text-slate-400"><span>{leftLabel}</span><span>{rightLabel}</span></div>
      )}
    </div>
  )
}

const TextInput = ({ value, onChange, placeholder }) => (
  <input type="text" value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="input-base" />
)
const TextArea = ({ value, onChange, placeholder, rows = 4 }) => (
  <textarea value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows} className="input-base resize-none" />
)
const Divider = ({ label }) => (
  <div className="border-t border-dashed border-slate-200 pt-5">
    <p className="text-xs font-semibold text-brand-700 uppercase tracking-wide mb-4">{label}</p>
  </div>
)

// ─── Sección 1: Datos de la clínica ──────────────────────────────────────────
function Section1({ d, s }) {
  return (
    <div className="space-y-6">
      <Field num="1" label="Nombre de la clínica" required>
        <TextInput value={d.clinic_name} onChange={v => s('clinic_name', v)} placeholder="Ej: Clínica Dental Sonrisas" />
      </Field>
      <Field num="2" label="Nombre del entrevistado" required>
        <TextInput value={d.interviewee_name} onChange={v => s('interviewee_name', v)} placeholder="Nombre completo" />
      </Field>
      <Field num="3" label="Cargo" required>
        <RadioGroup options={INTERVIEWEE_ROLES} value={d.interviewee_role} onChange={v => s('interviewee_role', v)} />
      </Field>
      <Field num="4" label="Ciudad y departamento" required>
        <TextInput value={d.city} onChange={v => s('city', v)} placeholder="Ej: Neiva, Huila" />
      </Field>
      <Field num="5" label="Fecha de la entrevista">
        <input type="date" value={d.interview_date || ''} onChange={e => s('interview_date', e.target.value)} className="input-base" />
      </Field>
      <Field num="6" label="Número de doctores">
        <RadioGroup options={NUM_DOCTORS} value={d.num_doctors} onChange={v => s('num_doctors', v)} cols={3} />
      </Field>
      <Field num="7" label="Número de sillas / consultorios">
        <RadioGroup options={NUM_CHAIRS} value={d.num_chairs} onChange={v => s('num_chairs', v)} cols={3} />
      </Field>
      <Field num="8" label="Años en operación">
        <RadioGroup options={YEARS_OPERATING} value={d.years_operating} onChange={v => s('years_operating', v)} />
      </Field>
      <Field num="9" label="Especialidades que ofrecen" hint="Puede seleccionar varias">
        <MultiSelect options={SPECIALTY_TYPES} value={d.specialty_types} onChange={v => s('specialty_types', v)} />
      </Field>
      <Field num="10" label="¿Por dónde llegan los pacientes nuevos?" hint="Puede seleccionar varios">
        <MultiSelect options={PATIENT_CHANNELS} value={d.patient_channels} onChange={v => s('patient_channels', v)} />
      </Field>
    </div>
  )
}

// ─── Sección 2: Comunicación con pacientes ────────────────────────────────────
function Section2({ d, s }) {
  return (
    <div className="space-y-6">
      <Field num="11" label="¿Qué canales usan para comunicarse con pacientes?" hint="Selecciona todos los que apliquen">
        <MultiSelect options={CONTACT_CHANNELS_USED} value={d.contact_channels_used} onChange={v => s('contact_channels_used', v)} />
      </Field>
      <Field num="12" label="¿Cuántos contactos de pacientes reciben por día en total?">
        <RadioGroup options={DAILY_MESSAGES} value={d.daily_messages} onChange={v => s('daily_messages', v)} cols={3} />
      </Field>
      <Field num="13" label="¿Quién atiende y responde los mensajes?">
        <RadioGroup options={WHO_RESPONDS} value={d.who_responds} onChange={v => s('who_responds', v)} />
      </Field>
      <Field num="14" label="¿En qué horario atienden mensajes y llamadas?">
        <TextInput value={d.response_schedule} onChange={v => s('response_schedule', v)} placeholder="Ej: Lunes a viernes 8am–6pm, sábados 9am–1pm" />
      </Field>
      <Field num="15" label="¿Qué pasa con mensajes que llegan fuera del horario?">
        <RadioGroup options={AFTER_HOURS} value={d.after_hours_behavior} onChange={v => s('after_hours_behavior', v)} cols={1} />
      </Field>
      <Field num="16" label="¿Han perdido pacientes por no responder o dar seguimiento a tiempo?">
        <RadioGroup options={LOST_PATIENTS_CONTACT} value={d.lost_patients_contact} onChange={v => s('lost_patients_contact', v)} />
      </Field>
      <Field num="17" label="¿Cuál es el mayor dolor en la comunicación con pacientes hoy?" hint="Puede seleccionar varios">
        <MultiSelect options={CONTACT_MAIN_PAIN} value={d.contact_main_pain} onChange={v => s('contact_main_pain', v)} cols={1} />
      </Field>
      <Field num="18" label="¿Tienen alguna forma de centralizar las conversaciones con pacientes?">
        <div className="space-y-3">
          <RadioGroup options={['Sí', 'No']} value={d.organizes_conversations} onChange={v => s('organizes_conversations', v)} cols={2} />
          {d.organizes_conversations === 'Sí' && (
            <TextInput value={d.organizes_conversations_how} onChange={v => s('organizes_conversations_how', v)} placeholder="¿Cómo lo hacen?" />
          )}
        </div>
      </Field>
    </div>
  )
}

// ─── Sección 3: Agenda y citas ────────────────────────────────────────────────
function Section3({ d, s }) {
  return (
    <div className="space-y-6">
      <Field num="19" label="¿Cómo gestionan la agenda de citas hoy?" hint="Puede seleccionar varios">
        <MultiSelect options={APPOINTMENT_MGMT} value={d.appointment_management} onChange={v => s('appointment_management', v)} />
      </Field>
      <Field num="20" label="¿Con qué frecuencia alguien agenda por WhatsApp pero la cita no queda registrada?">
        <RadioGroup options={UNREGISTERED_FREQ} value={d.unregistered_appointments} onChange={v => s('unregistered_appointments', v)} />
      </Field>
      <Field num="21" label="¿Cuántas citas incumplidas (no-show) tienen a la semana?">
        <RadioGroup options={WEEKLY_NOSHOWS} value={d.weekly_noshows} onChange={v => s('weekly_noshows', v)} cols={3} />
      </Field>
      <Field num="22" label="¿Envían recordatorios de cita?">
        <RadioGroup options={SENDS_REMINDERS} value={d.sends_reminders} onChange={v => s('sends_reminders', v)} />
      </Field>
      <Field num="23" label="¿Cómo envían esos recordatorios?" hint="Puede seleccionar varios">
        <MultiSelect options={REMINDER_METHODS} value={d.reminder_method} onChange={v => s('reminder_method', v)} />
      </Field>
      <Field num="24" label="¿Cuánto tiempo antes envían el recordatorio?">
        <TextInput value={d.reminder_timing} onChange={v => s('reminder_timing', v)} placeholder="Ej: 1 día antes, el mismo día por la mañana..." />
      </Field>
      <Field num="25" label="¿Qué tan difícil es manejar cancelaciones y reagendamientos?">
        <ScaleInput value={d.cancellation_difficulty} onChange={v => s('cancellation_difficulty', v)} leftLabel="1 = Muy fácil" rightLabel="5 = Muy difícil" />
      </Field>

      <Divider label="Pacientes recurrentes que agendan directo en consultorio" />
      <Field num="26" label="¿Qué porcentaje de sus pacientes agenda la próxima cita al salir del consultorio?" hint="Ej: ortodoncia, tratamientos largos con citas programadas">
        <RadioGroup options={RECURRING_PATIENT_SHARE} value={d.recurring_patient_share} onChange={v => s('recurring_patient_share', v)} />
      </Field>
      <Field num="27" label="Para estos pacientes con cita ya agendada, ¿cómo les hacen seguimiento antes de la cita?">
        <RadioGroup options={RECURRING_FOLLOWUP_METHOD} value={d.recurring_followup_method} onChange={v => s('recurring_followup_method', v)} cols={1} />
      </Field>
      <Field num="28" label="¿Qué pasa cuando ese paciente no aparece? ¿Hay un proceso para contactarlo?" hint="Ej: ortodoncia, control mensual programado que no llegó">
        <TextArea value={d.in_clinic_booking_process} onChange={v => s('in_clinic_booking_process', v)} placeholder="Describe el proceso actual..." rows={3} />
      </Field>
    </div>
  )
}

// ─── Sección 4: Historial y pacientes ────────────────────────────────────────
function Section4({ d, s }) {
  return (
    <div className="space-y-6">
      <Field num="29" label="¿Cómo llevan el historial clínico de los pacientes?" required>
        <RadioGroup options={CLINICAL_RECORD_MGMT} value={d.clinical_record_mgmt} onChange={v => s('clinical_record_mgmt', v)} cols={1} />
      </Field>
      <Field num="30" label="¿Qué información guardan de cada paciente?" hint="Puede seleccionar varios">
        <MultiSelect options={PATIENT_DATA_STORED} value={d.patient_data_stored} onChange={v => s('patient_data_stored', v)} cols={1} />
      </Field>
      <Field num="31" label="¿Tienen una base de datos de todos sus pacientes activos?">
        <div className="space-y-3">
          <RadioGroup options={['Sí, centralizada', 'Sí, pero dispersa', 'No']} value={d.has_patient_database} onChange={v => s('has_patient_database', v)} />
          {d.has_patient_database && d.has_patient_database !== 'No' && (
            <TextInput value={d.total_active_patients} onChange={v => s('total_active_patients', v)} placeholder="Aprox. ¿cuántos pacientes activos tienen?" />
          )}
        </div>
      </Field>
      <Field num="32" label="¿Qué hacen con pacientes que no vuelven después de varios meses?" highlight hint="⭐ Clave — aquí está una de las mayores oportunidades del CRM">
        <RadioGroup options={REACTIVATION_PRACTICE} value={d.reactivation_practice} onChange={v => s('reactivation_practice', v)} cols={1} />
      </Field>
      <Field num="33" label="¿A partir de cuánto tiempo consideran que un paciente está inactivo?">
        <RadioGroup options={PATIENT_INACTIVE_THRESHOLD} value={d.patient_inactive_threshold} onChange={v => s('patient_inactive_threshold', v)} cols={2} />
      </Field>
      <Field num="34" label="¿Cómo hacen seguimiento a los planes de tratamiento? ¿Saben qué pacientes tienen un tratamiento incompleto?">
        <TextArea value={d.treatment_plan_tracking} onChange={v => s('treatment_plan_tracking', v)} placeholder="Describe cómo lo hacen hoy..." rows={3} />
      </Field>
    </div>
  )
}

// ─── Sección 5: Pagos y finanzas ─────────────────────────────────────────────
function Section5({ d, s }) {
  return (
    <div className="space-y-6">
      <Field num="35" label="¿Qué medios de pago aceptan?" hint="Puede seleccionar varios">
        <MultiSelect options={PAYMENT_METHODS_ACCEPTED} value={d.payment_methods_accepted} onChange={v => s('payment_methods_accepted', v)} />
      </Field>
      <Field num="36" label="¿Cómo llevan el control de pagos y deudas de pacientes?">
        <RadioGroup options={PAYMENT_TRACKING} value={d.payment_tracking} onChange={v => s('payment_tracking', v)} cols={1} />
      </Field>
      <Field num="37" label="¿Ofrecen planes de pago en cuotas para tratamientos costosos?">
        <div className="space-y-3">
          <RadioGroup options={['Sí, siempre', 'A veces', 'No']} value={d.installment_plans} onChange={v => s('installment_plans', v)} />
          {d.installment_plans && d.installment_plans !== 'No' && (
            <TextArea value={d.debt_followup} onChange={v => s('debt_followup', v)} placeholder="¿Cómo hacen seguimiento a esas cuotas? ¿Tienen problemas de mora?" rows={3} />
          )}
        </div>
      </Field>
      <Field num="38" label="¿Cuáles son los principales problemas con pagos hoy?" hint="Puede seleccionar varios">
        <MultiSelect options={PAYMENT_PROBLEMS} value={d.payment_problems} onChange={v => s('payment_problems', v)} cols={1} />
      </Field>
      <Field num="39" label="¿En qué rango está el ingreso mensual aproximado de la clínica?" hint="Confidencial — solo para segmentación interna">
        <RadioGroup options={MONTHLY_REVENUE_RANGE} value={d.monthly_revenue_range} onChange={v => s('monthly_revenue_range', v)} />
      </Field>
    </div>
  )
}

// ─── Sección 6: IA y automatización ──────────────────────────────────────────
function Section6({ d, s }) {
  return (
    <div className="space-y-6">
      <Field num="40" label="¿Qué tan familiarizados están con la automatización o los bots de atención?">
        <RadioGroup options={AUTOMATION_AWARENESS} value={d.automation_awareness} onChange={v => s('automation_awareness', v)} cols={1} />
      </Field>
      <Field num="41" label="Si existiera un CRM completo con IA que automatizara la gestión de la clínica, ¿lo usarían?" highlight>
        <RadioGroup options={WOULD_USE_TOOL} value={d.would_use_tool} onChange={v => s('would_use_tool', v)} />
      </Field>
      <Field num="42" label="¿Qué funcionalidades serían más valiosas para ustedes?" highlight hint="⭐ Seleccionen máximo 5 — las más urgentes">
        <MultiSelect options={FEATURES_INTEREST} value={d.features_interest} onChange={v => s('features_interest', v)} cols={1} />
      </Field>
      <Field num="43" label="¿Actualmente pagan por algún software para la clínica?">
        <div className="space-y-3">
          <RadioGroup options={['Sí', 'No']} value={d.pays_for_software} onChange={v => s('pays_for_software', v)} cols={2} />
          {d.pays_for_software === 'Sí' && (
            <TextInput value={d.software_details} onChange={v => s('software_details', v)} placeholder="¿Cuál y cuánto pagan por mes?" />
          )}
        </div>
      </Field>
      <Field num="44" label="¿Qué tan abiertos están a adoptar una nueva herramienta digital?">
        <RadioGroup options={OPENNESS_ADOPTION} value={d.openness_to_adoption} onChange={v => s('openness_to_adoption', v)} />
      </Field>
      <Field num="45" label="¿Qué sería indispensable para que adoptaran una herramienta nueva?">
        <TextArea value={d.adoption_requirements} onChange={v => s('adoption_requirements', v)} placeholder="Requisitos, miedos, condiciones que mencionan..." rows={3} />
      </Field>
      <Field num="46" label="¿Cuánto estarían dispuestos a pagar por mes por un CRM completo con automatización IA?">
        <RadioGroup options={WILLINGNESS_TO_PAY} value={d.willingness_to_pay} onChange={v => s('willingness_to_pay', v)} cols={1} />
      </Field>
      <Field num="47" label="¿Quién tomaría la decisión de adoptar una herramienta nueva?">
        <RadioGroup options={DECISION_MAKERS} value={d.decision_maker} onChange={v => s('decision_maker', v)} />
      </Field>
    </div>
  )
}

// ─── Sección 7: Dolores y problemas ──────────────────────────────────────────
function Section7({ d, s }) {
  return (
    <div className="space-y-6">
      <Field num="48" label="¿Cuáles son los 3 principales problemas que tienen hoy en la gestión de la clínica?" required highlight hint="⭐ La pregunta más importante — anota textualmente con sus propias palabras">
        <TextArea value={d.top_3_problems} onChange={v => s('top_3_problems', v)} placeholder="Escribe lo que dicen sin filtrar..." rows={6} />
      </Field>
      <Field num="49" label="¿Han perdido pacientes por problemas de comunicación o seguimiento?">
        <div className="space-y-3">
          <RadioGroup options={LOST_PATIENTS_COMM} value={d.lost_patients_communication} onChange={v => s('lost_patients_communication', v)} />
          {d.lost_patients_communication === 'Sí' && (
            <TextInput value={d.lost_patients_frequency} onChange={v => s('lost_patients_frequency', v)} placeholder="¿Con qué frecuencia? Describe..." />
          )}
        </div>
      </Field>
      <Field num="50" label="¿Qué parte del día o la semana les consume más tiempo innecesario?">
        <TextArea value={d.time_wasting_activity} onChange={v => s('time_wasting_activity', v)} placeholder="Describe la actividad o proceso..." rows={3} />
      </Field>
      <Field num="51" label="¿Hacen seguimiento a pacientes que pidieron presupuesto pero no iniciaron tratamiento?">
        <div className="space-y-3">
          <RadioGroup options={['Sí', 'No']} value={d.commercial_followup} onChange={v => s('commercial_followup', v)} cols={2} />
          {d.commercial_followup === 'Sí' && (
            <TextInput value={d.commercial_followup_how} onChange={v => s('commercial_followup_how', v)} placeholder="¿Cómo lo hacen?" />
          )}
        </div>
      </Field>
      <Field num="52" label="¿Han intentado usar algún software para mejorar la gestión? ¿Por qué lo dejaron?">
        <div className="space-y-3">
          <RadioGroup options={['Sí', 'No']} value={d.tried_software} onChange={v => s('tried_software', v)} cols={2} />
          {d.tried_software === 'Sí' && (
            <TextArea value={d.tried_software_details} onChange={v => s('tried_software_details', v)} placeholder="¿Cuál? ¿Por qué no funcionó o lo dejaron?" rows={3} />
          )}
        </div>
      </Field>
      <Field num="53" label="¿Qué tan satisfechos están con cómo manejan la comunicación con pacientes hoy?">
        <ScaleInput value={d.communication_satisfaction} onChange={v => s('communication_satisfaction', v)} leftLabel="1 = Muy insatisfecho" rightLabel="5 = Muy satisfecho" />
      </Field>
      <Field num="54" label="¿Qué tan satisfechos están con la operación general de la clínica (agenda, pagos, historial)?">
        <ScaleInput value={d.ops_satisfaction} onChange={v => s('ops_satisfaction', v)} leftLabel="1 = Muy insatisfecho" rightLabel="5 = Muy satisfecho" />
      </Field>
    </div>
  )
}

// ─── Sección 8: Cierre y notas ────────────────────────────────────────────────
function Section8({ d, s }) {
  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <p className="text-amber-800 text-sm font-semibold">🔒 Evaluación interna — No mostrar al entrevistado</p>
      </div>
      <Field num="55" label="Nivel de dolor percibido en la entrevista">
        <ScaleInput value={d.pain_level} onChange={v => s('pain_level', v)} leftLabel="1 = Sin dolor real" rightLabel="5 = Dolor muy alto" />
      </Field>
      <Field num="56" label="Nivel de interés percibido en el producto">
        <ScaleInput value={d.interest_level} onChange={v => s('interest_level', v)} leftLabel="1 = Sin interés" rightLabel="5 = Muy interesado" />
      </Field>
      <Field num="57" label="¿Esta clínica sería un buen cliente potencial?">
        <RadioGroup options={GOOD_CLIENT} value={d.good_potential_client} onChange={v => s('good_potential_client', v)} cols={3} />
      </Field>
      <Field num="58" label="¿Qué funcionalidad del CRM le generaría más valor a esta clínica en particular?" hint="Tu percepción tras la conversación">
        <TextInput value={d.best_crm_feature} onChange={v => s('best_crm_feature', v)} placeholder="Ej: Reactivación automática de inactivos, cobros automáticos..." />
      </Field>
      <Field num="59" label="Notas adicionales y observaciones libres">
        <TextArea value={d.additional_notes} onChange={v => s('additional_notes', v)} placeholder="Contexto, anécdotas, señales de compra, objeciones..." rows={5} />
      </Field>
      <Field num="60" label="¿Aceptó que lo contactemos cuando el producto esté listo?">
        <RadioGroup options={['Sí', 'No']} value={d.accepted_followup} onChange={v => s('accepted_followup', v)} cols={2} />
      </Field>
      {d.accepted_followup === 'Sí' && (
        <Field num="61" label="Correo o teléfono de contacto (opcional)">
          <TextInput value={d.followup_contact} onChange={v => s('followup_contact', v)} placeholder="email@clinica.com o +57 300 000 0000" />
        </Field>
      )}
    </div>
  )
}

// ─── Componente principal ─────────────────────────────────────────────────────
export default function InterviewForm({ initialData = {}, interviewId = null, onSaved }) {
  const [currentSection, setCurrentSection] = useState(1)
  const [data, setData] = useState({ ...DEFAULT_FORM_DATA, ...initialData })
  const [saveStatus, setSaveStatus] = useState('idle')
  const [saveError, setSaveError] = useState('')
  const [savedId, setSavedId] = useState(interviewId)

  const set = useCallback((field, value) => setData(prev => ({ ...prev, [field]: value })), [])

  async function handleSave(markComplete = false) {
    setSaveStatus('saving')
    setSaveError('')
    const payload = { ...data, status: markComplete ? 'completed' : data.status, updated_at: new Date().toISOString() }
    let result
    if (savedId) {
      result = await supabase.from('interviews').update(payload).eq('id', savedId).select().single()
    } else {
      result = await supabase.from('interviews').insert(payload).select().single()
    }
    if (result.error) {
      setSaveStatus('error')
      setSaveError(result.error.message)
      setTimeout(() => setSaveStatus('idle'), 4000)
    } else {
      setSaveStatus('saved')
      setSavedId(result.data.id)
      setTimeout(() => setSaveStatus('idle'), 3000)
      if (onSaved) onSaved(result.data)
    }
  }

  const sectionComponents = {
    1: <Section1 d={data} s={set} />,
    2: <Section2 d={data} s={set} />,
    3: <Section3 d={data} s={set} />,
    4: <Section4 d={data} s={set} />,
    5: <Section5 d={data} s={set} />,
    6: <Section6 d={data} s={set} />,
    7: <Section7 d={data} s={set} />,
    8: <Section8 d={data} s={set} />,
  }

  const info = SECTIONS[currentSection - 1]

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progreso */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-500">Sección {currentSection} de {SECTIONS.length}</span>
          <span className="text-xs font-medium text-brand-600">{Math.round((currentSection / SECTIONS.length) * 100)}% completado</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-brand-500 rounded-full transition-all duration-300" style={{ width: `${(currentSection / SECTIONS.length) * 100}%` }} />
        </div>
        <div className="flex gap-1 mt-3 overflow-x-auto pb-1">
          {SECTIONS.map(sec => (
            <button key={sec.id} onClick={() => setCurrentSection(sec.id)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                sec.id === currentSection ? 'bg-brand-700 text-white shadow-sm'
                : sec.id < currentSection ? 'bg-brand-100 text-brand-700'
                : 'bg-slate-100 text-slate-500'
              }`}>
              <span>{sec.icon}</span>
              <span className="hidden md:inline">{sec.title}</span>
              <span className="md:hidden">{sec.id}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Contenido */}
      <div className="section-card mb-6">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
          <span className="text-2xl">{info.icon}</span>
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Sección {currentSection} de {SECTIONS.length}</p>
            <h2 className="font-display font-bold text-slate-900 text-lg">{info.title}</h2>
          </div>
        </div>
        {sectionComponents[currentSection]}
      </div>

      {/* Estado */}
      {saveStatus === 'saved' && (
        <div className="flex items-center gap-2 text-brand-700 bg-brand-50 border border-brand-200 rounded-xl px-4 py-3 mb-4">
          <Check size={16} /><span className="text-sm font-medium">✓ Guardado exitosamente en Supabase</span>
        </div>
      )}
      {saveStatus === 'error' && (
        <div className="flex items-center gap-2 text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 mb-4">
          <AlertCircle size={16} /><span className="text-sm font-medium">Error al guardar: {saveError}</span>
        </div>
      )}

      {/* Navegación */}
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={() => setCurrentSection(s => Math.max(1, s - 1))}
          disabled={currentSection === 1} className="btn-secondary disabled:opacity-40">
          <ChevronLeft size={16} />Anterior
        </button>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => handleSave(false)} disabled={saveStatus === 'saving'} className="btn-secondary">
            {saveStatus === 'saving' ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            Guardar
          </button>
          {currentSection < SECTIONS.length ? (
            <button type="button" onClick={() => { handleSave(false); setCurrentSection(s => Math.min(SECTIONS.length, s + 1)) }} className="btn-primary">
              Siguiente<ChevronRight size={16} />
            </button>
          ) : (
            <button type="button" onClick={() => handleSave(true)} disabled={saveStatus === 'saving'} className="btn-primary">
              {saveStatus === 'saving' ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
              Completar entrevista
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
