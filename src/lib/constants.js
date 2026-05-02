// ─── SECCIÓN 1: Datos de la clínica ───────────────────────────
export const INTERVIEWEE_ROLES = [
  'Dueño/Director',
  'Administrador',
  'Recepcionista',
  'Doctor',
  'Otro',
]
export const NUM_DOCTORS     = ['1', '2-3', '4-6', '7-10', 'Más de 10']
export const NUM_CHAIRS      = ['1', '2', '3', '4', '5+']
export const YEARS_OPERATING = [
  'Menos de 1 año', '1-3 años', '3-5 años', '5-10 años', 'Más de 10 años',
]
export const PATIENT_CHANNELS = [
  'WhatsApp', 'Instagram', 'Referidos', 'Google', 'Facebook',
  'Caminan directo', 'TikTok', 'Otro',
]
export const SPECIALTY_TYPES = [
  'Odontología general',
  'Ortodoncia',
  'Endodoncia',
  'Cirugía oral',
  'Implantología',
  'Odontopediatría',
  'Periodoncia',
  'Estética dental',
  'Multiespecialidad',
  'Otra',
]

// ─── SECCIÓN 2: Comunicación con pacientes ─────────────────────
export const CONTACT_CHANNELS_USED = [
  'WhatsApp personal',
  'WhatsApp Business',
  'Llamada telefónica',
  'Email',
  'Instagram DM',
  'Facebook Messenger',
  'SMS',
  'Visita directa al consultorio',
]
export const DAILY_MESSAGES   = ['1-10', '11-30', '31-60', '61-100', 'Más de 100']
export const WHO_RESPONDS     = ['Recepcionista', 'El doctor mismo', 'Varios miembros', 'Nadie fijo']
export const AFTER_HOURS      = [
  'Se ignoran hasta el día siguiente',
  'Se responden después sin sistema',
  'Nadie los ve',
  'Respuesta automática básica',
]
export const LOST_PATIENTS_CONTACT = [
  'Sí, frecuentemente',
  'Sí, ocasionalmente',
  'No',
  'No saben',
]
export const CONTACT_MAIN_PAIN = [
  'Mensajes sin responder',
  'No hay horario claro de atención',
  'Un solo número para todo',
  'No saben de dónde viene cada paciente',
  'No hay seguimiento post-cita',
  'Ninguno',
]

// ─── SECCIÓN 3: Agenda y citas ─────────────────────────────────
export const APPOINTMENT_MGMT = [
  'Agenda física/cuaderno',
  'Excel o Google Sheets',
  'App de agenda (ej: Doctoralia)',
  'WhatsApp directamente',
  'Software especializado odontológico',
  'Google Calendar',
  'De memoria',
]
export const UNREGISTERED_FREQ = ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre']
export const WEEKLY_NOSHOWS    = ['0', '1-2', '3-5', '6-10', 'Más de 10']
export const SENDS_REMINDERS   = ['Sí, siempre', 'A veces', 'No']
export const REMINDER_METHODS  = [
  'WhatsApp manual',
  'Llamada telefónica',
  'Email',
  'SMS',
  'No envían',
  'App automática',
]
// Pacientes recurrentes (agendan en consultorio)
export const RECURRING_PATIENT_SHARE = [
  'Menos del 20%',
  '20-40%',
  '40-60%',
  '60-80%',
  'Más del 80%',
]
export const RECURRING_FOLLOWUP_METHOD = [
  'El paciente llama cuando quiere',
  'Nosotros llamamos manualmente',
  'WhatsApp manual',
  'No hacemos seguimiento',
  'Sistema automático',
]

// ─── SECCIÓN 4: Historial clínico y pacientes ──────────────────
export const CLINICAL_RECORD_MGMT = [
  'Papel / carpetas físicas',
  'Excel o Google Sheets',
  'Software odontológico (ej: Odoo, Dentsply)',
  'App móvil',
  'Fotos en el celular',
  'No llevan registro estructurado',
]
export const PATIENT_DATA_STORED = [
  'Nombre y teléfono',
  'Historial de tratamientos',
  'Radiografías/imágenes',
  'Historial de pagos',
  'Alergias y antecedentes médicos',
  'Presupuestos presentados',
  'Fechas de próximas citas',
  'Nada estructurado',
]
export const REACTIVATION_PRACTICE = [
  'Sí, tenemos un proceso definido',
  'A veces, informalmente',
  'No, esperamos que el paciente vuelva',
  'No saben cuántos pacientes inactivos tienen',
]
export const PATIENT_INACTIVE_THRESHOLD = [
  'Menos de 3 meses',
  '3-6 meses',
  '6-12 meses',
  'Más de 1 año',
  'No lo medimos',
]

// ─── SECCIÓN 5: Pagos y finanzas operativas ────────────────────
export const PAYMENT_METHODS_ACCEPTED = [
  'Efectivo',
  'Transferencia bancaria',
  'Tarjeta débito/crédito',
  'Nequi / Daviplata',
  'Financiación propia (cuotas)',
  'Seguros / EPS',
  'Otro',
]
export const PAYMENT_TRACKING = [
  'Cuaderno / planilla física',
  'Excel',
  'Software contable (ej: Siigo, Alegra)',
  'Software odontológico integrado',
  'No llevan control sistemático',
]
export const PAYMENT_PROBLEMS = [
  'Pacientes que no pagan a tiempo',
  'No saben qué pacientes deben dinero',
  'Difícil hacer seguimiento de cuotas',
  'No envían cobros / recordatorios de pago',
  'No aceptan todos los medios de pago',
  'No hay problema significativo',
]
export const MONTHLY_REVENUE_RANGE = [
  'Menos de $3M COP',
  '$3M–$8M COP',
  '$8M–$20M COP',
  '$20M–$50M COP',
  'Más de $50M COP',
  'Prefiero no decirlo',
]

// ─── SECCIÓN 6: IA, automatización y disposición ──────────────
export const AUTOMATION_AWARENESS = [
  'Sí, ya uso algo de automatización',
  'Sé que existe pero no lo uso',
  'He escuchado del tema vagamente',
  'No sé qué es eso',
]
export const FEATURES_INTEREST = [
  'Bot que responde WhatsApp automáticamente',
  'Recordatorios automáticos de cita (WA/SMS/email)',
  'Seguimiento automático post-tratamiento',
  'Reactivación de pacientes inactivos',
  'Agenda en línea para que el paciente se programe solo',
  'Historial clínico digital centralizado',
  'Control de pagos y cobros automáticos',
  'Reportes y métricas del negocio',
  'Presupuestos digitales con seguimiento',
  'Gestión de múltiples sedes',
]
export const OPENNESS_ADOPTION = [
  'Muy abiertos', 'Abiertos con condiciones', 'Poco abiertos', 'Cerrados',
]
export const WOULD_USE_TOOL = [
  'Definitivamente sí', 'Probablemente sí', 'No sé', 'Probablemente no',
]
export const WILLINGNESS_TO_PAY = [
  'Nada',
  'Menos de $50.000 COP',
  '$50.000–$120.000 COP',
  '$120.000–$250.000 COP',
  '$250.000–$500.000 COP',
  'Más de $500.000 COP',
]
export const DECISION_MAKERS = [
  'Yo mismo', 'El dueño', 'Dueño + administrador', 'Todo el equipo',
]

// ─── SECCIÓN 7: Dolores y problemas generales ─────────────────
export const LOST_PATIENTS_COMM = ['Sí', 'No', 'No saben']

// ─── SECCIÓN 8: Cierre ────────────────────────────────────────
export const GOOD_CLIENT = ['Sí', 'No', 'Tal vez']

// ─── Navegación de secciones ──────────────────────────────────
export const SECTIONS = [
  { id: 1, title: 'Datos de la Clínica',          icon: '🏥' },
  { id: 2, title: 'Comunicación con Pacientes',    icon: '💬' },
  { id: 3, title: 'Agenda y Citas',                icon: '📅' },
  { id: 4, title: 'Historial y Pacientes',         icon: '🗂️' },
  { id: 5, title: 'Pagos y Finanzas',              icon: '💰' },
  { id: 6, title: 'IA y Automatización',           icon: '🤖' },
  { id: 7, title: 'Dolores y Problemas',           icon: '⚡' },
  { id: 8, title: 'Cierre y Notas',                icon: '✅' },
]

// ─── Defaults completos del formulario ────────────────────────
export const DEFAULT_FORM_DATA = {
  // S1
  clinic_name: '',
  interviewee_name: '',
  interviewee_role: '',
  city: '',
  interview_date: new Date().toISOString().split('T')[0],
  num_doctors: '',
  num_chairs: '',
  years_operating: '',
  specialty_types: [],
  patient_channels: [],

  // S2
  contact_channels_used: [],
  daily_messages: '',
  who_responds: '',
  response_schedule: '',
  after_hours_behavior: '',
  lost_patients_contact: '',
  contact_main_pain: [],
  organizes_conversations: '',
  organizes_conversations_how: '',

  // S3
  appointment_management: [],
  unregistered_appointments: '',
  weekly_noshows: '',
  sends_reminders: '',
  reminder_method: [],
  reminder_timing: '',
  cancellation_difficulty: 3,
  recurring_patient_share: '',
  recurring_followup_method: '',
  in_clinic_booking_process: '',

  // S4
  clinical_record_mgmt: '',
  patient_data_stored: [],
  has_patient_database: '',
  total_active_patients: '',
  reactivation_practice: '',
  patient_inactive_threshold: '',
  treatment_plan_tracking: '',

  // S5
  payment_methods_accepted: [],
  payment_tracking: '',
  payment_problems: [],
  monthly_revenue_range: '',
  debt_followup: '',
  installment_plans: '',

  // S6
  automation_awareness: '',
  features_interest: [],
  openness_to_adoption: '',
  adoption_requirements: '',
  would_use_tool: '',
  willingness_to_pay: '',
  decision_maker: '',
  pays_for_software: '',
  software_details: '',

  // S7
  top_3_problems: '',
  lost_patients_communication: '',
  lost_patients_frequency: '',
  time_wasting_activity: '',
  commercial_followup: '',
  commercial_followup_how: '',
  tried_software: '',
  tried_software_details: '',
  communication_satisfaction: 3,
  ops_satisfaction: 3,

  // S8
  pain_level: 3,
  interest_level: 3,
  good_potential_client: '',
  best_crm_feature: '',
  additional_notes: '',
  accepted_followup: '',
  followup_contact: '',

  status: 'pending',
}
