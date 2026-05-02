import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { TrendingUp, Users, MessageCircle, AlertTriangle, Star, Phone, Bot, CreditCard } from 'lucide-react'

const COLORS = ['#166944', '#27a267', '#4dbf87', '#87d7ae', '#1a8453', '#0f4d33']

function StatCard({ icon: Icon, label, value, sub, color = 'brand' }) {
  const map = {
    brand: 'bg-brand-50 text-brand-700',
    amber: 'bg-amber-50 text-amber-700',
    rose: 'bg-rose-50 text-rose-700',
    slate: 'bg-slate-100 text-slate-600',
    violet: 'bg-violet-50 text-violet-700',
  }
  return (
    <div className="card p-4">
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${map[color]}`}><Icon size={18} /></div>
        <div>
          <p className="text-xs text-slate-500 font-medium">{label}</p>
          <p className="text-2xl font-display font-bold text-slate-900 mt-0.5">{value}</p>
          {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
        </div>
      </div>
    </div>
  )
}

function countOptions(interviews, field) {
  const counts = {}
  interviews.forEach(iv => {
    const val = iv[field]
    if (!val || val === '') return
    const items = Array.isArray(val) ? val : [String(val)]
    items.forEach(v => { counts[v] = (counts[v] || 0) + 1 })
  })
  return Object.entries(counts).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count)
}

function extractCommonWords(interviews, ...fields) {
  const stop = new Set(['de','la','el','en','y','a','los','las','un','una','que','con','se','no','por','su','es','del','para','como','al','lo','más','hay','o','pero','si','muy','ya','cuando','porque','tiene','hace','son','esto','también','todo','nos','le','me','te','mi','tu','les'])
  const wc = {}
  interviews.forEach(iv => {
    fields.forEach(f => {
      const text = (iv[f] || '').toLowerCase()
      text.split(/[\s,.\-\/\\()!?;:]+/).forEach(w => {
        if (w.length >= 4 && !stop.has(w)) wc[w] = (wc[w] || 0) + 1
      })
    })
  })
  return Object.entries(wc).sort((a,b) => b[1]-a[1]).slice(0,18).map(([word,count]) => ({ word, count }))
}

function HBar({ label, count, total }) {
  if (!total) return null
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-slate-600 w-48 flex-shrink-0 truncate" title={label}>{label}</span>
      <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-brand-500 rounded-full" style={{ width: `${(count/total)*100}%` }} />
      </div>
      <span className="text-sm font-semibold text-slate-700 w-6 text-right">{count}</span>
    </div>
  )
}

export default function InsightsDashboard({ interviews }) {
  const total = interviews.length
  if (total === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-4xl mb-3">📊</div>
        <p className="text-slate-500 font-medium">Sin datos aún</p>
        <p className="text-slate-400 text-sm mt-1">Realiza al menos una entrevista para ver insights</p>
      </div>
    )
  }

  const usesWhatsapp = interviews.filter(iv =>
    (iv.contact_channels_used || []).some(c => c.toLowerCase().includes('whatsapp'))
  ).length
  const lostPatients = interviews.filter(iv =>
    iv.lost_patients_contact === 'Sí, frecuentemente' || iv.lost_patients_contact === 'Sí, ocasionalmente' ||
    iv.lost_patients_communication === 'Sí'
  ).length
  const highInterest = interviews.filter(iv => (iv.interest_level || 0) >= 4).length
  const highPain    = interviews.filter(iv => (iv.pain_level || 0) >= 4).length
  const accepted    = interviews.filter(iv => iv.accepted_followup === 'Sí').length
  const wouldUse    = interviews.filter(iv =>
    iv.would_use_tool === 'Definitivamente sí' || iv.would_use_tool === 'Probablemente sí'
  ).length
  const noReactivation = interviews.filter(iv =>
    iv.reactivation_practice === 'No, esperamos que el paciente vuelva' ||
    iv.reactivation_practice === 'No saben cuántos pacientes inactivos tienen'
  ).length
  const paymentProblems = interviews.filter(iv =>
    (iv.payment_problems || []).some(p => p !== 'No hay problema significativo')
  ).length

  const avgPain     = total > 0 ? (interviews.reduce((s,iv) => s+(iv.pain_level||0),0)/total).toFixed(1) : 0
  const avgInterest = total > 0 ? (interviews.reduce((s,iv) => s+(iv.interest_level||0),0)/total).toFixed(1) : 0

  const payDist      = countOptions(interviews, 'willingness_to_pay')
  const wouldUseDist = countOptions(interviews, 'would_use_tool')
  const featuresDist = countOptions(interviews, 'features_interest').slice(0, 10)
  const recordMgmt   = countOptions(interviews, 'clinical_record_mgmt')
  const openness     = countOptions(interviews, 'openness_to_adoption')
  const commonWords  = extractCommonWords(interviews, 'top_3_problems', 'time_wasting_activity')

  return (
    <div className="space-y-8">
      {/* KPIs principales */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={MessageCircle} label="Usan WhatsApp" value={`${Math.round((usesWhatsapp/total)*100)}%`} sub={`${usesWhatsapp} de ${total}`} color="brand" />
        <StatCard icon={AlertTriangle} label="Perdieron pacientes" value={`${Math.round((lostPatients/total)*100)}%`} sub="por comunicación" color="rose" />
        <StatCard icon={Bot} label="Usarían el CRM con IA" value={`${Math.round((wouldUse/total)*100)}%`} sub={`${wouldUse} clínicas`} color="violet" />
        <StatCard icon={Phone} label="Aceptaron seguimiento" value={accepted} sub={`de ${total} entrevistadas`} color="brand" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Star} label="Interés alto (4-5)" value={`${Math.round((highInterest/total)*100)}%`} sub={`${highInterest} clínicas`} color="amber" />
        <StatCard icon={AlertTriangle} label="Dolor alto (4-5)" value={`${Math.round((highPain/total)*100)}%`} sub={`${highPain} clínicas`} color="rose" />
        <StatCard icon={Users} label="Sin reactivación activa" value={`${Math.round((noReactivation/total)*100)}%`} sub="oportunidad de IA" color="amber" />
        <StatCard icon={CreditCard} label="Problemas con pagos" value={`${Math.round((paymentProblems/total)*100)}%`} sub="dolor cobros/mora" color="slate" />
      </div>

      {/* Promedios */}
      <div className="grid grid-cols-2 gap-3">
        <div className="card p-5 text-center">
          <p className="text-xs text-slate-500 font-medium mb-1">Dolor promedio</p>
          <div className="text-4xl font-display font-bold text-rose-600">{avgPain}</div>
          <p className="text-xs text-slate-400 mt-1">escala 1–5</p>
          <div className="flex justify-center gap-1 mt-2">
            {[1,2,3,4,5].map(n => <div key={n} className={`h-1.5 w-8 rounded-full ${n<=Math.round(avgPain)?'bg-rose-400':'bg-slate-100'}`}/>)}
          </div>
        </div>
        <div className="card p-5 text-center">
          <p className="text-xs text-slate-500 font-medium mb-1">Interés promedio</p>
          <div className="text-4xl font-display font-bold text-brand-600">{avgInterest}</div>
          <p className="text-xs text-slate-400 mt-1">escala 1–5</p>
          <div className="flex justify-center gap-1 mt-2">
            {[1,2,3,4,5].map(n => <div key={n} className={`h-1.5 w-8 rounded-full ${n<=Math.round(avgInterest)?'bg-brand-400':'bg-slate-100'}`}/>)}
          </div>
        </div>
      </div>

      {/* Funcionalidades más deseadas */}
      <div className="section-card">
        <h3 className="font-display font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Bot size={18} className="text-violet-600" />
          Funcionalidades más deseadas del CRM
        </h3>
        <div className="space-y-2">
          {featuresDist.map(({ name, count }) => <HBar key={name} label={name} count={count} total={total} />)}
          {featuresDist.length === 0 && <p className="text-slate-400 text-sm text-center py-4">Sin datos aún</p>}
        </div>
      </div>

      {/* Disposición a pagar */}
      <div className="section-card">
        <h3 className="font-display font-bold text-slate-800 mb-4 flex items-center gap-2">
          <TrendingUp size={18} className="text-brand-600" />
          Disposición a pagar / mes
        </h3>
        {payDist.length > 0 ? (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={payDist} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 9 }} interval={0} angle={-20} textAnchor="end" height={55} />
              <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip formatter={val => [`${val} clínicas`, 'Cantidad']} />
              <Bar dataKey="count" radius={[4,4,0,0]}>
                {payDist.map((_,i) => <Cell key={i} fill={COLORS[i%COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : <p className="text-slate-400 text-sm text-center py-8">Sin datos</p>}
      </div>

      {/* ¿Usaría el CRM? */}
      <div className="section-card">
        <h3 className="font-display font-bold text-slate-800 mb-4">¿Usaría el CRM con IA?</h3>
        <div className="space-y-2">
          {wouldUseDist.map(({ name, count }) => <HBar key={name} label={name} count={count} total={total} />)}
        </div>
      </div>

      {/* Gestión de historial clínico */}
      <div className="section-card">
        <h3 className="font-display font-bold text-slate-800 mb-4">¿Cómo gestionan el historial clínico hoy?</h3>
        <div className="space-y-2">
          {recordMgmt.map(({ name, count }) => <HBar key={name} label={name} count={count} total={total} />)}
        </div>
      </div>

      {/* Apertura */}
      <div className="section-card">
        <h3 className="font-display font-bold text-slate-800 mb-4">Apertura a nueva herramienta</h3>
        <div className="space-y-2">
          {openness.map(({ name, count }) => (
            <div key={name} className="flex items-center gap-3">
              <span className="text-sm text-slate-600 w-48 flex-shrink-0">{name}</span>
              <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full" style={{ width: `${(count/total)*100}%` }} />
              </div>
              <span className="text-sm font-semibold text-slate-700 w-6 text-right">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Palabras clave de dolor */}
      <div className="section-card">
        <h3 className="font-display font-bold text-slate-800 mb-4">Palabras más frecuentes en dolores</h3>
        {commonWords.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {commonWords.map(({ word, count }) => (
              <span key={word} className="px-3 py-1.5 rounded-full text-sm font-medium border"
                style={{
                  fontSize: `${Math.min(0.75 + count * 0.1, 1.1)}rem`,
                  backgroundColor: `rgba(22, 105, 68, ${0.07 + count * 0.04})`,
                  borderColor: `rgba(22, 105, 68, ${0.12 + count * 0.06})`,
                  color: '#166944',
                }}>
                {word} <span className="opacity-60 text-xs">({count})</span>
              </span>
            ))}
          </div>
        ) : <p className="text-slate-400 text-sm">No hay suficientes datos aún</p>}
      </div>

      {/* Clínicas prioritarias */}
      <div className="section-card">
        <h3 className="font-display font-bold text-slate-800 mb-4">Clínicas prioritarias (dolor ≥ 4 + interés ≥ 4)</h3>
        <div className="space-y-2">
          {interviews
            .filter(iv => (iv.pain_level||0) >= 4 && (iv.interest_level||0) >= 4)
            .sort((a,b) => (b.pain_level+b.interest_level) - (a.pain_level+a.interest_level))
            .map(iv => (
              <div key={iv.id} className="flex items-center justify-between p-3 rounded-lg bg-brand-50 border border-brand-100">
                <div>
                  <p className="font-medium text-slate-800 text-sm">{iv.clinic_name}</p>
                  <p className="text-xs text-slate-500">{iv.city} {iv.willingness_to_pay ? `• WTP: ${iv.willingness_to_pay}` : ''}</p>
                </div>
                <div className="flex gap-2 text-xs flex-wrap justify-end">
                  <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-medium">⚡ {iv.pain_level}</span>
                  <span className="px-2 py-0.5 rounded-full bg-brand-100 text-brand-700 font-medium">✦ {iv.interest_level}</span>
                  {iv.accepted_followup === 'Sí' && <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-medium">📞</span>}
                  {iv.good_potential_client === 'Sí' && <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-medium">✓</span>}
                </div>
              </div>
            ))}
          {interviews.filter(iv => (iv.pain_level||0) >= 4 && (iv.interest_level||0) >= 4).length === 0 && (
            <p className="text-slate-400 text-sm text-center py-4">Ninguna clínica cumple estos criterios aún</p>
          )}
        </div>
      </div>
    </div>
  )
}
