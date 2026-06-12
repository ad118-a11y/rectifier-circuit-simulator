const ROWS = [
  { prop: 'Number of Diodes',   hw: '1',            fw: '2',             br: '4' },
  { prop: 'Conduction Period',  hw: 'Positive half', fw: 'Both halves',  br: 'Both halves' },
  { prop: 'Vdc (Average)',      hw: 'Vm / π',        fw: '2Vm / π',      br: '2Vm / π' },
  { prop: 'Vrms (Output)',      hw: 'Vm / 2',        fw: 'Vm / √2',      br: 'Vm / √2' },
  { prop: 'Ripple Factor (γ)',  hw: '1.21',          fw: '0.482',        br: '0.482' },
  { prop: 'Efficiency (η)',     hw: '40.6 %',        fw: '81.2 %',       br: '81.2 %' },
  { prop: 'Ripple Frequency',   hw: 'f',             fw: '2f',           br: '2f' },
  { prop: 'PIV per diode',      hw: 'Vm',            fw: '2Vm',          br: 'Vm' },
  { prop: 'Transformer',        hw: 'Simple',        fw: 'Center-tapped',br: 'Simple' },
  { prop: 'Diode Voltage Drop', hw: '1 × Vd',       fw: '1 × Vd',       br: '2 × Vd' },
  { prop: 'Output Smoothness',  hw: 'Low',           fw: 'Medium',       br: 'Medium' },
  { prop: 'Relative Cost',      hw: 'Low',           fw: 'Medium',       br: 'Medium' },
]

export default function ComparisonTable() {
  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden">
      {/* Header row */}
      <div className="grid grid-cols-4 gap-0 border-b border-slate-700 bg-slate-800/60">
        <div className="px-4 py-3 text-slate-400 text-xs font-semibold">Property</div>
        <div className="px-4 py-3 text-blue-400  text-xs font-semibold text-center">Half Wave</div>
        <div className="px-4 py-3 text-green-400 text-xs font-semibold text-center">Full Wave (CT)</div>
        <div className="px-4 py-3 text-purple-400 text-xs font-semibold text-center">Bridge</div>
      </div>

      {/* Data rows */}
      {ROWS.map(({ prop, hw, fw, br }, i) => (
        <div
          key={prop}
          className={`grid grid-cols-4 gap-0 border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors ${
            i % 2 === 0 ? '' : 'bg-slate-800/20'
          }`}
        >
          <div className="px-4 py-2.5 text-slate-400 text-xs">{prop}</div>
          <div className="px-4 py-2.5 text-blue-300   text-xs text-center font-mono">{hw}</div>
          <div className="px-4 py-2.5 text-green-300  text-xs text-center font-mono">{fw}</div>
          <div className="px-4 py-2.5 text-purple-300 text-xs text-center font-mono">{br}</div>
        </div>
      ))}
    </div>
  )
}
