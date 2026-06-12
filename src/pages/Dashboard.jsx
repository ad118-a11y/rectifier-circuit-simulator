import { Link } from 'react-router-dom'
import SystemFlow from '../components/SystemFlow'
import QualityBadge from '../components/QualityBadge'

const NAV_CARDS = [
  {
    path: '/half-wave',
    title: 'Precision Half-Wave Rectifier',
    desc: 'Op-amp + diode feedback loop. Eliminates Vd drop — load sees Vout = Vin. Compare vs standard diode. η = 40.6%, γ = 1.21.',
    badge: 'precision',
    accent: 'border-blue-500/30 hover:border-blue-400/60 hover:bg-blue-500/5',
    icon: (
      <svg viewBox="0 0 80 40" className="w-16 h-8 opacity-70">
        <path d="M0 20 Q10 20 15 20 Q20 0 25 0 Q30 0 35 20 Q40 20 80 20" fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,1"/>
        <path d="M0 20 Q10 20 15 20 Q20 2 25 2 Q30 2 35 20 Q40 20 80 20" fill="none" stroke="#4ade80" strokeWidth="1.8"/>
        <circle cx="38" cy="20" r="2" fill="#f59e0b" opacity="0.8"/>
      </svg>
    ),
  },
  {
    path: '/full-wave',
    title: 'Precision Full-Wave Rectifier',
    desc: 'Absolute-value op-amp circuit (2 op-amps). Vout = |Vin| — perfect rectification. Both halves, no Vd loss. η = 81.2%, γ = 0.482.',
    badge: 'precision',
    accent: 'border-green-500/30 hover:border-green-400/60 hover:bg-green-500/5',
    icon: (
      <svg viewBox="0 0 80 40" className="w-16 h-8 opacity-70">
        <path d="M0 20 Q5 0 10 0 Q15 0 20 20 Q25 0 30 0 Q35 0 40 20 Q45 0 50 0 Q55 0 60 20 Q65 0 70 0 Q75 0 80 20" fill="none" stroke="#4ade80" strokeWidth="1.8"/>
        <circle cx="20" cy="0" r="2" fill="#f59e0b" opacity="0.8"/>
        <circle cx="60" cy="0" r="2" fill="#f59e0b" opacity="0.8"/>
      </svg>
    ),
  },
  {
    path: '/bridge',
    title: 'Bridge Rectifier',
    desc: '4-diode bridge — both half cycles, no center-tapped transformer. Compare standard bridge output vs precision op-amp reference. PIV = Vm.',
    badge: 'bridge',
    accent: 'border-purple-500/30 hover:border-purple-400/60 hover:bg-purple-500/5',
    icon: (
      <svg viewBox="0 0 80 40" className="w-16 h-8 opacity-70">
        <path d="M0 20 Q5 0 10 0 Q15 0 20 20 Q25 0 30 0 Q35 0 40 20 Q45 0 50 0 Q55 0 60 20 Q65 0 70 0 Q75 0 80 20" fill="none" stroke="#c084fc" strokeWidth="1.5"/>
        <path d="M0 20 Q5 0 10 0 Q15 0 20 20 Q25 0 30 0 Q35 0 40 20" fill="none" stroke="#4ade80" strokeWidth="1" strokeDasharray="3,2" opacity="0.6"/>
      </svg>
    ),
  },
  {
    path: '/filter',
    title: 'Filter Analysis',
    desc: 'Capacitor filter effect on ripple. Choose precision or standard rectifier, sweep capacitance, compare filtered vs unfiltered DC.',
    accent: 'border-cyan-500/30 hover:border-cyan-400/60 hover:bg-cyan-500/5',
    icon: (
      <svg viewBox="0 0 80 40" className="w-16 h-8 opacity-70">
        <path d="M0 5 Q10 5 15 5 Q20 35 30 35 Q40 35 50 35 Q60 35 70 35 Q78 35 80 35" fill="none" stroke="#22d3ee" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    path: '/comparison',
    title: 'Comparison',
    desc: 'Side-by-side comparison: standard diode, precision op-amp, and bridge waveforms. Includes diode vs op-amp DC advantage table.',
    accent: 'border-yellow-500/30 hover:border-yellow-400/60 hover:bg-yellow-500/5',
    icon: (
      <svg viewBox="0 0 80 40" className="w-16 h-8 opacity-70">
        <line x1="0" y1="20" x2="80" y2="20" stroke="#475569" strokeWidth="0.8" strokeDasharray="2,2"/>
        <path d="M0 20 Q10 5 20 20 Q30 35 40 20 Q50 5 60 20" fill="none" stroke="#f87171" strokeWidth="1.2"/>
        <path d="M0 20 Q5 5 10 20 Q15 5 20 20 Q25 5 30 20 Q35 5 40 20 Q45 5 50 20 Q55 5 60 20" fill="none" stroke="#4ade80" strokeWidth="1.2"/>
      </svg>
    ),
  },
  {
    path: '/about',
    title: 'About',
    desc: 'Project details, op-amp precision rectifier concepts, formulas reference, and future scope.',
    accent: 'border-slate-500/30 hover:border-slate-400/60 hover:bg-slate-500/5',
    icon: (
      <div className="text-slate-400 text-2xl select-none">ℹ</div>
    ),
  },
]

const SUMMARY = [
  { title: 'Precision Op-Amp',  val: 'No Vd Loss',   sub: 'Zero diode voltage drop',   color: 'text-green-400',  bg: 'bg-green-500/10  border-green-500/20' },
  { title: 'AC → DC',           val: 'η up to 81.2%', sub: 'Rectification efficiency',  color: 'text-cyan-400',   bg: 'bg-cyan-500/10   border-cyan-500/20' },
  { title: 'Ripple Factor',     val: '0.482 – 1.21',  sub: 'Lower is smoother',         color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
  { title: 'Op-Amp Supply',     val: '±5 – ±24 V',    sub: 'Vcc rails output',          color: 'text-amber-400',  bg: 'bg-amber-500/10  border-amber-500/20' },
]

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* ── Hero ── */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight">
            Rectifier Circuit Simulator
          </h1>
        </div>
        <p className="text-slate-300 text-lg mb-2">
          Precision Op-Amp Rectifier Simulation — Half Wave, Full Wave &amp; Bridge
        </p>
        <p className="text-slate-500 text-sm max-w-2xl mx-auto mb-6">
          Simulate precision op-amp rectifier circuits side-by-side with standard diode rectifiers.
          See how the op-amp feedback loop eliminates the diode forward voltage drop (Vd ≈ 0.7V)
          for perfect AC-to-DC conversion — critical for low-voltage and instrumentation applications.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <QualityBadge type="precision" />
          <QualityBadge type="no-vd-loss" />
          <QualityBadge type="opamp" />
          <QualityBadge type="bridge" />
          <QualityBadge type="filter-on" />
          <QualityBadge type="high-efficiency" />
        </div>
      </div>

      {/* ── Op-Amp advantage callout ── */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl px-6 py-4 mb-8 text-center">
        <p className="text-amber-400 text-xs font-semibold mb-1 uppercase tracking-widest">Op-Amp Precision Rectifier Advantage</p>
        <p className="text-slate-300 text-sm">
          Standard diode: Vout_peak = Vm − Vd &nbsp;|&nbsp;
          Precision op-amp: Vout_peak = <span className="text-green-400 font-semibold">Vm (no loss)</span>
          &nbsp;— the op-amp drives Vd higher to compensate its own feedback diode.
        </p>
      </div>

      {/* ── System Flow ── */}
      <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-6 mb-10">
        <p className="text-slate-400 text-xs font-semibold text-center uppercase tracking-widest mb-5">
          Signal Flow
        </p>
        <SystemFlow />
      </div>

      {/* ── Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {SUMMARY.map(({ title, val, sub, color, bg }) => (
          <div key={title} className={`rounded-2xl p-5 border ${bg}`}>
            <p className="text-slate-400 text-xs mb-2">{title}</p>
            <p className={`text-xl font-bold font-mono ${color}`}>{val}</p>
            <p className="text-slate-500 text-xs mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* ── Navigation Cards ── */}
      <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">
        Simulators
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {NAV_CARDS.map(({ path, title, desc, badge, accent, icon }) => (
          <Link
            key={path}
            to={path}
            className={`group bg-slate-800/40 border rounded-2xl p-6 transition-all duration-200 hover:scale-[1.015] hover:shadow-xl hover:shadow-slate-900/50 ${accent}`}
          >
            <div className="flex items-start justify-between mb-4">
              {icon}
              {badge && <QualityBadge type={badge} />}
            </div>
            <h3 className="text-white font-semibold mb-2">{title}</h3>
            <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
            <div className="mt-4 text-cyan-400 text-xs font-medium group-hover:gap-2 flex items-center gap-1 transition-all">
              Open Simulator <span>→</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
