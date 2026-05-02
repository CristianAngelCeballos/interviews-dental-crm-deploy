import * as XLSX from 'xlsx'
import { format } from 'date-fns'

// Mapa de campos → etiquetas en español (orden de columnas en la hoja 1)
const FIELD_LABELS = {
  // S1
  clinic_name:           'Nombre de la Clínica',
  interviewee_name:      'Entrevistado',
  interviewee_role:      'Cargo',
  city:                  'Ciudad / Departamento',
  interview_date:        'Fecha Entrevista',
  num_doctors:           'Nº Doctores',
  num_chairs:            'Nº Sillas',
  years_operating:       'Años Operando',
  specialty_types:       'Especialidades',
  patient_channels:      'Canales Adquisición',
  // S2
  contact_channels_used:       'Canales de Comunicación Usados',
  daily_messages:              'Mensajes/Contactos por Día',
  who_responds:                'Quién Responde',
  response_schedule:           'Horario de Atención',
  after_hours_behavior:        'Mensajes Fuera de Horario',
  lost_patients_contact:       '¿Perdieron Pacientes por No Responder?',
  contact_main_pain:           'Dolor Principal en Comunicación',
  organizes_conversations:     '¿Centralizan Conversaciones?',
  organizes_conversations_how: 'Cómo Centralizan',
  // S3
  appointment_management:    'Gestión de Agenda',
  unregistered_appointments: 'Citas sin Registrar',
  weekly_noshows:            'No-Shows por Semana',
  sends_reminders:           '¿Envían Recordatorios?',
  reminder_method:           'Método de Recordatorio',
  reminder_timing:           'Tiempo Antes del Recordatorio',
  cancellation_difficulty:   'Dificultad Cancelaciones (1-5)',
  recurring_patient_share:   '% Pacientes que Agendan en Consultorio',
  recurring_followup_method: 'Seguimiento a Pacientes Recurrentes',
  in_clinic_booking_process: 'Proceso cuando No-Show de Recurrente',
  // S4
  clinical_record_mgmt:        'Gestión de Historial Clínico',
  patient_data_stored:         'Datos que Guardan del Paciente',
  has_patient_database:        '¿Tienen Base de Pacientes?',
  total_active_patients:       'Total Pacientes Activos',
  reactivation_practice:       'Práctica de Reactivación de Inactivos',
  patient_inactive_threshold:  'Umbral de Paciente Inactivo',
  treatment_plan_tracking:     'Seguimiento a Planes de Tratamiento',
  // S5
  payment_methods_accepted: 'Medios de Pago Aceptados',
  payment_tracking:         'Control de Pagos',
  installment_plans:        '¿Ofrecen Cuotas?',
  debt_followup:            'Seguimiento de Cuotas / Mora',
  payment_problems:         'Problemas con Pagos',
  monthly_revenue_range:    'Ingreso Mensual Aprox.',
  // S6
  automation_awareness:  'Familiaridad con Automatización',
  would_use_tool:        '¿Usaría el CRM con IA?',
  features_interest:     'Funcionalidades de Mayor Interés',
  pays_for_software:     '¿Pagan por Software Actualmente?',
  software_details:      'Software Actual y Costo',
  openness_to_adoption:  'Apertura a Nueva Herramienta',
  adoption_requirements: 'Requisitos para Adopción',
  willingness_to_pay:    'Disposición a Pagar/Mes',
  decision_maker:        '¿Quién Decide?',
  // S7
  top_3_problems:              '3 Problemas Principales',
  lost_patients_communication: '¿Perdieron Pacientes (Comunicación)?',
  lost_patients_frequency:     'Frecuencia de Pérdida',
  time_wasting_activity:       'Actividad que Consume Más Tiempo',
  commercial_followup:         '¿Seguimiento Comercial de Presupuestos?',
  commercial_followup_how:     'Cómo Hacen Seguimiento Comercial',
  tried_software:              '¿Han Intentado Software?',
  tried_software_details:      'Software Intentado / Por Qué Lo Dejaron',
  communication_satisfaction:  'Satisfacción Comunicación (1-5)',
  ops_satisfaction:            'Satisfacción Operación General (1-5)',
  // S8
  pain_level:            'Dolor Percibido (1-5)',
  interest_level:        'Interés Percibido (1-5)',
  good_potential_client: '¿Buen Cliente Potencial?',
  best_crm_feature:      'Funcionalidad de Mayor Valor para Esta Clínica',
  additional_notes:      'Notas Adicionales',
  accepted_followup:     '¿Aceptó Ser Contactado?',
  followup_contact:      'Contacto de Seguimiento',
  status:                'Estado',
  created_at:            'Fecha Registro',
}

// Preguntas cerradas (para hoja 2 — resumen)
const CLOSED_FIELDS = [
  'interviewee_role', 'num_doctors', 'num_chairs', 'years_operating',
  'daily_messages', 'who_responds', 'after_hours_behavior', 'lost_patients_contact',
  'organizes_conversations', 'unregistered_appointments', 'weekly_noshows',
  'sends_reminders', 'cancellation_difficulty', 'recurring_patient_share',
  'recurring_followup_method', 'clinical_record_mgmt', 'has_patient_database',
  'reactivation_practice', 'patient_inactive_threshold',
  'payment_tracking', 'installment_plans', 'monthly_revenue_range',
  'automation_awareness', 'would_use_tool', 'openness_to_adoption',
  'willingness_to_pay', 'decision_maker', 'pays_for_software',
  'lost_patients_communication', 'commercial_followup', 'tried_software',
  'communication_satisfaction', 'ops_satisfaction',
  'sends_reminders', 'pain_level', 'interest_level', 'good_potential_client',
  'accepted_followup', 'status',
  // multi-select también se pueden resumir
  'specialty_types', 'patient_channels', 'contact_channels_used',
  'contact_main_pain', 'appointment_management', 'reminder_method',
  'patient_data_stored', 'payment_methods_accepted', 'payment_problems',
  'features_interest',
]

// Preguntas abiertas (para hoja 3)
const OPEN_FIELDS = [
  'top_3_problems',
  'additional_notes',
  'time_wasting_activity',
  'commercial_followup_how',
  'tried_software_details',
  'lost_patients_frequency',
  'response_schedule',
  'reminder_timing',
  'adoption_requirements',
  'organizes_conversations_how',
  'software_details',
  'in_clinic_booking_process',
  'treatment_plan_tracking',
  'debt_followup',
  'best_crm_feature',
  'followup_contact',
]

function fmt(key, val) {
  if (val === null || val === undefined) return ''
  if (Array.isArray(val)) return val.join(', ')
  return String(val)
}

export function exportAllToExcel(interviews) {
  const wb = XLSX.utils.book_new()
  const keys = Object.keys(FIELD_LABELS)
  const headers = Object.values(FIELD_LABELS)

  // ── Hoja 1: Entrevistas completas ─────────────────────────
  const rows = interviews.map(iv => keys.map(k => fmt(k, iv[k])))
  const ws1 = XLSX.utils.aoa_to_sheet([headers, ...rows])
  ws1['!cols'] = headers.map(() => ({ wch: 28 }))
  XLSX.utils.book_append_sheet(wb, ws1, 'Entrevistas Completas')

  // ── Hoja 2: Resumen por pregunta ──────────────────────────
  const summaryRows = [['Pregunta', 'Opción / Respuesta', 'Cantidad de Clínicas', '% del Total']]
  const seen = new Set()

  CLOSED_FIELDS.forEach(key => {
    if (seen.has(key)) return
    seen.add(key)
    const label = FIELD_LABELS[key] || key
    const counts = {}
    interviews.forEach(iv => {
      const val = iv[key]
      if (val === null || val === undefined || val === '') return
      const items = Array.isArray(val) ? val : [String(val)]
      items.forEach(v => { counts[v] = (counts[v] || 0) + 1 })
    })
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1])
    if (entries.length === 0) return
    entries.forEach(([opt, count], i) => {
      const pct = interviews.length > 0 ? ((count / interviews.length) * 100).toFixed(1) + '%' : '—'
      summaryRows.push([i === 0 ? label : '', opt, count, pct])
    })
    summaryRows.push(['', '', '', ''])
  })

  const ws2 = XLSX.utils.aoa_to_sheet(summaryRows)
  ws2['!cols'] = [{ wch: 42 }, { wch: 38 }, { wch: 22 }, { wch: 14 }]
  XLSX.utils.book_append_sheet(wb, ws2, 'Resumen por Pregunta')

  // ── Hoja 3: Respuestas abiertas ───────────────────────────
  const openRows = [['Clínica', 'Ciudad', 'Pregunta', 'Respuesta']]
  interviews.forEach(iv => {
    OPEN_FIELDS.forEach(key => {
      const val = iv[key]
      if (!val || String(val).trim() === '') return
      openRows.push([
        iv.clinic_name || '',
        iv.city || '',
        FIELD_LABELS[key] || key,
        String(val),
      ])
    })
  })

  const ws3 = XLSX.utils.aoa_to_sheet(openRows)
  ws3['!cols'] = [{ wch: 26 }, { wch: 22 }, { wch: 42 }, { wch: 90 }]
  XLSX.utils.book_append_sheet(wb, ws3, 'Respuestas Abiertas')

  const dateStr = format(new Date(), 'yyyy-MM-dd')
  XLSX.writeFile(wb, `entrevistas_clinicas_${dateStr}.xlsx`)
}

export function exportSingleToExcel(interview) {
  const wb = XLSX.utils.book_new()
  const rows = Object.entries(FIELD_LABELS).map(([key, label]) => [label, fmt(key, interview[key])])
  const ws = XLSX.utils.aoa_to_sheet([['Campo', 'Respuesta'], ...rows])
  ws['!cols'] = [{ wch: 42 }, { wch: 70 }]
  XLSX.utils.book_append_sheet(wb, ws, 'Entrevista')

  const dateStr = format(new Date(), 'yyyy-MM-dd')
  const slug = (interview.clinic_name || 'clinica').toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '')
  XLSX.writeFile(wb, `entrevista_${slug}_${dateStr}.xlsx`)
}
