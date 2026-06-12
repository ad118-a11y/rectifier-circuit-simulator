import QualityBadge from './QualityBadge'

/** Combined slider + number input */
function SliderInput({ label, value, min, max, step, unit, onChange }) {
  const handleNum = (e) => {
    const v = parseFloat(e.target.value)
    if (!isNaN(v)) onChange(Math.min(max, Math.max(min, v)))
  }
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <label className="text-slate-300 text-xs font-medium">{label}</label>
        <span className="text-cyan-400 text-xs font-mono font-semibold">
          {value} <span className="text-slate-500">{unit}</span>
        </span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full mb-1"
      />
      <div className="flex justify-between text-slate-600 text-xs mb-1.5">
        <span>{min}</span><span>{max}</span>
      </div>
      <input
        type="number"
        min={min} max={max} step={step} value={value}
        onChange={handleNum}
        className="w-full bg-slate-700/60 border border-slate-600 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors"
      />
    </div>
  )
}

/**
 * SidebarControls — parameter panel for all rectifier pages
 *
 * @param {{ params, onChange, showFilter, showVcc, showVd }} props
 *   showVcc  – show op-amp supply voltage slider (precision rectifier pages)
 *   showVd   – show diode drop slider (set false for pure precision pages)
 */
export default function SidebarControls({ params, onChange, showFilter = true, showVcc = false, showVd = true }) {
  const set = (key) => (val) => onChange({ ...params, [key]: val })

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5 sticky top-20">
      <h3 className="text-white font-semibold text-sm mb-5 flex items-center gap-2">
        <span className="text-cyan-400">⚙</span> Circuit Parameters
      </h3>

      <SliderInput label="Peak Input Voltage (Vm)" value={params.Vm}
        min={1} max={100} step={0.5} unit="V" onChange={set('Vm')} />

      <SliderInput label="Input Frequency (f)" value={params.f}
        min={1} max={1000} step={1} unit="Hz" onChange={set('f')} />

      {showVd && (
        <SliderInput label="Diode Forward Drop (Vd)" value={params.Vd}
          min={0} max={2} step={0.05} unit="V" onChange={set('Vd')} />
      )}

      <SliderInput label="Load Resistance (RL)" value={params.RL}
        min={10} max={10000} step={10} unit="Ω" onChange={set('RL')} />

      {/* Op-Amp supply voltage */}
      {showVcc && (
        <div className="mb-5">
          <div className="border border-amber-500/20 bg-amber-500/5 rounded-xl p-3 mb-3">
            <p className="text-amber-400 text-xs font-semibold mb-2 flex items-center gap-1">
              ⊕ Op-Amp Supply
            </p>
            <SliderInput label="Supply Voltage (±Vcc)" value={params.Vcc}
              min={5} max={24} step={1} unit="V" onChange={set('Vcc')} />
            <p className="text-slate-500 text-xs">Op-amp output rails at ±{params.Vcc}V</p>
          </div>
        </div>
      )}

      {showFilter && (
        <>
          <SliderInput label="Filter Capacitance (C)" value={params.C}
            min={0} max={10000} step={10} unit="µF" onChange={set('C')} />

          <div className="mb-5">
            <button
              onClick={() => onChange({ ...params, filterEnabled: !params.filterEnabled })}
              className="flex items-center justify-between w-full"
            >
              <span className="text-slate-300 text-xs font-medium">Capacitor Filter</span>
              <div className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${
                params.filterEnabled ? 'bg-cyan-500' : 'bg-slate-600'
              }`}>
                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${
                  params.filterEnabled ? 'left-5' : 'left-0.5'
                }`} />
              </div>
            </button>
            <div className="flex items-center gap-2 mt-2">
              <QualityBadge type={params.filterEnabled ? 'filter-on' : 'filter-off'} />
            </div>
          </div>
        </>
      )}

      <div className="border-t border-slate-700/60 pt-4 mt-2">
        <p className="text-slate-500 text-xs font-medium mb-3">Simulation Settings</p>
        <SliderInput label="Duration" value={params.duration}
          min={0.02} max={1} step={0.02} unit="s" onChange={set('duration')} />
        <SliderInput label="Sample Points" value={params.points}
          min={500} max={5000} step={100} unit="" onChange={set('points')} />
      </div>
    </div>
  )
}
