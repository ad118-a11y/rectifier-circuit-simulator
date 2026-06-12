const BADGE = {
  'half-wave':       { label: 'Half Wave',        cls: 'bg-blue-500/15 text-blue-400 border-blue-500/30' },
  'full-wave':       { label: 'Full Wave',         cls: 'bg-green-500/15 text-green-400 border-green-500/30' },
  'bridge':          { label: 'Bridge',            cls: 'bg-purple-500/15 text-purple-400 border-purple-500/30' },
  'precision':       { label: 'Precision Op-Amp',  cls: 'bg-amber-500/15 text-amber-400 border-amber-500/30' },
  'opamp':           { label: 'Op-Amp',            cls: 'bg-orange-500/15 text-orange-400 border-orange-500/30' },
  'filter-on':       { label: 'Filter ON',         cls: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30' },
  'filter-off':      { label: 'Filter OFF',        cls: 'bg-slate-500/15 text-slate-400 border-slate-500/30' },
  'low-ripple':      { label: 'Low Ripple',        cls: 'bg-green-500/15 text-green-400 border-green-500/30' },
  'high-ripple':     { label: 'High Ripple',       cls: 'bg-red-500/15 text-red-400 border-red-500/30' },
  'high-efficiency': { label: 'High Efficiency',   cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' },
  'low-efficiency':  { label: 'Low Efficiency',    cls: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30' },
  'center-tapped':   { label: 'Center-Tapped',     cls: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30' },
  'no-vd-loss':      { label: 'No Vd Loss',        cls: 'bg-teal-500/15 text-teal-400 border-teal-500/30' },
}

export default function QualityBadge({ type, custom }) {
  const cfg = BADGE[type] ?? { label: custom || type, cls: 'bg-slate-500/15 text-slate-400 border-slate-500/30' }
  return (
    <span className={`inline-block text-xs px-2 py-0.5 rounded-full border font-medium whitespace-nowrap ${cfg.cls}`}>
      {cfg.label}
    </span>
  )
}
