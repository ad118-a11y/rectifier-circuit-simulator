const STEPS = [
  { label: 'AC Input Signal',   sub: 'Sinusoidal source',     color: 'border-blue-500/40 bg-blue-500/10 text-blue-400' },
  { label: 'Rectifier Circuit', sub: 'Diode-based conversion', color: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400' },
  { label: 'Filter Circuit',    sub: 'Capacitor smoothing',    color: 'border-yellow-500/40 bg-yellow-500/10 text-yellow-400' },
  { label: 'DC Output',         sub: 'Stable DC voltage',      color: 'border-green-500/40 bg-green-500/10 text-green-400' },
]

export default function SystemFlow({ compact = false }) {
  return (
    <div className={`flex items-center justify-center gap-2 flex-wrap ${compact ? '' : 'py-2'}`}>
      {STEPS.map((s, i) => (
        <div key={s.label} className="flex items-center gap-2">
          <div className={`border rounded-xl px-4 py-3 text-center ${s.color}`}>
            <p className="text-xs font-semibold whitespace-nowrap">{s.label}</p>
            {!compact && <p className="text-xs opacity-60 mt-0.5 whitespace-nowrap">{s.sub}</p>}
          </div>
          {i < STEPS.length - 1 && (
            <span className="text-slate-600 text-lg select-none">→</span>
          )}
        </div>
      ))}
    </div>
  )
}
