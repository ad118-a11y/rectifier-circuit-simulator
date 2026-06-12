import { useState, useMemo } from 'react'
import WaveformChart from '../components/WaveformChart'
import ResultCard from '../components/ResultCard'
import QualityBadge from '../components/QualityBadge'
import { generateTimeArray, generateACSignal } from '../utils/signalUtils'
import { halfWaveRectify, fullWaveRectify, bridgeRectify,
         precisionHalfWaveRectify, precisionFullWaveRectify } from '../utils/rectifierUtils'
import { applyCapacitorFilter, calcRippleVoltage, calcRipplePercent } from '../utils/filterUtils'
import { calcHalfWave, calcFullWave, calcBridge,
         calcPrecisionHalfWave, calcPrecisionFullWave, fmt } from '../utils/calculationUtils'

const RECTIFIERS = [
  {
    key: 'prec-hw',   label: 'Precision Half-Wave (Op-Amp)',
    fn: (ac, Vd, Vcc) => precisionHalfWaveRectify(ac, Vcc, Vd),
    calcFn: (Vm, Vd, RL) => calcPrecisionHalfWave(Vm, RL),
    type: 'half', badge: 'precision', precision: true,
  },
  {
    key: 'prec-fw',   label: 'Precision Full-Wave (Op-Amp)',
    fn: (ac, Vd, Vcc) => precisionFullWaveRectify(ac, Vcc),
    calcFn: (Vm, Vd, RL) => calcPrecisionFullWave(Vm, RL),
    type: 'full', badge: 'precision', precision: true,
  },
  {
    key: 'half',   label: 'Standard Half-Wave',
    fn: (ac, Vd) => halfWaveRectify(ac, Vd),
    calcFn: (Vm, Vd, RL) => calcHalfWave(Vm, Vd, RL),
    type: 'half', badge: 'half-wave', precision: false,
  },
  {
    key: 'full',   label: 'Standard Full-Wave',
    fn: (ac, Vd) => fullWaveRectify(ac, Vd),
    calcFn: (Vm, Vd, RL) => calcFullWave(Vm, Vd, RL),
    type: 'full', badge: 'full-wave', precision: false,
  },
  {
    key: 'bridge', label: 'Bridge Rectifier',
    fn: (ac, Vd) => bridgeRectify(ac, Vd),
    calcFn: (Vm, Vd, RL) => calcBridge(Vm, Vd, RL),
    type: 'bridge', badge: 'bridge', precision: false,
  },
]

export default function FilterAnalysis() {
  const [rectType, setRectType] = useState('prec-fw')
  const [Vm,  setVm]  = useState(12)
  const [f,   setF]   = useState(50)
  const [Vd,  setVd]  = useState(0.7)
  const [Vcc, setVcc] = useState(15)
  const [RL,  setRL]  = useState(1000)
  const [C,   setC]   = useState(1000)
  const [dur, setDur] = useState(0.1)
  const [pts, setPts] = useState(1000)

  const { chartDataComp, chartDataCap, stats } = useMemo(() => {
    const C_F    = C * 1e-6
    const entry  = RECTIFIERS.find((r) => r.key === rectType)
    const tArr   = generateTimeArray(dur, pts)
    const ac     = generateACSignal(Vm, f, tArr)
    const rect   = entry.fn(ac, Vd, Vcc)
    const filt   = applyCapacitorFilter(rect, C_F, RL)

    const calc      = entry.calcFn(Vm, Vd, RL)
    const rippleV   = calcRippleVoltage(calc.Vdc, RL, f, C_F, entry.type)
    const ripplePct = calcRipplePercent(rippleV, calc.Vdc)

    const chartDataComp = filt.map((d) => ({
      t: d.t,
      'Rectified (no filter)': d.vout,
      'Filtered DC':           d.vfilt,
    }))

    const caps = [C * 0.1, C, C * 10].map((cv) => {
      if (cv < 1) return null
      return applyCapacitorFilter(rect, cv * 1e-6, RL)
    })
    const chartDataCap = filt.map((d, i) => ({
      t: d.t,
      'No Filter':                               d.vout,
      [`C = ${fmt(C * 0.1, 0)} µF`]:             caps[0]?.[i]?.vfilt ?? d.vout,
      [`C = ${fmt(C, 0)} µF`]:                   caps[1]?.[i]?.vfilt ?? d.vout,
      [`C = ${fmt(Math.min(C * 10, 10000), 0)} µF`]: caps[2]?.[i]?.vfilt ?? d.vout,
    }))

    return { chartDataComp, chartDataCap, stats: { calc, rippleV, ripplePct, C_F } }
  }, [rectType, Vm, f, Vd, Vcc, RL, C, dur, pts])

  const compLines = [
    { key: 'Rectified (no filter)', color: '#94a3b8', name: 'Rectified (no filter)', dash: '4 2' },
    { key: 'Filtered DC',           color: '#4ade80', name: 'Filtered DC' },
  ]
  const capLines = [
    { key: 'No Filter',                             color: '#475569', name: 'No Filter',              dash: '3 2' },
    { key: `C = ${fmt(C * 0.1, 0)} µF`,             color: '#f87171', name: `C = ${fmt(C * 0.1, 0)} µF` },
    { key: `C = ${fmt(C, 0)} µF`,                   color: '#facc15', name: `C = ${fmt(C, 0)} µF` },
    { key: `C = ${fmt(Math.min(C * 10, 10000), 0)} µF`, color: '#4ade80', name: `C = ${fmt(Math.min(C*10,10000), 0)} µF` },
  ]

  const entry = RECTIFIERS.find((r) => r.key === rectType)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Filter Analysis</h1>
          <p className="text-slate-400 text-sm">Capacitor filter effect on ripple — precision op-amp & standard rectifiers</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <QualityBadge type={entry.badge} />
          <QualityBadge type="filter-on" />
          {entry.precision && <QualityBadge type="no-vd-loss" />}
        </div>
      </div>

      {/* Rectifier selector + params */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Rectifier type */}
        <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5">
          <h3 className="text-slate-300 text-sm font-medium mb-4">Rectifier Type</h3>
          <div className="flex flex-col gap-2">
            {RECTIFIERS.map((r) => (
              <button key={r.key} onClick={() => setRectType(r.key)}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-medium transition-colors border ${
                  rectType === r.key
                    ? r.precision
                      ? 'bg-amber-500/15 text-amber-400 border-amber-500/40'
                      : 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40'
                    : 'text-slate-400 border-slate-700 hover:bg-slate-700/40 hover:text-white'
                }`}>
                {r.precision && <span className="text-amber-400 mr-1">⊕</span>}
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Parameter sliders */}
        <div className="lg:col-span-2 bg-slate-800/40 border border-slate-700 rounded-2xl p-5">
          <h3 className="text-slate-300 text-sm font-medium mb-4">Parameters</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: 'Vm (V)',   val: Vm,  set: setVm,  min: 1,    max: 100,   step: 0.5 },
              { label: 'f (Hz)',   val: f,   set: setF,   min: 1,    max: 1000,  step: 1 },
              { label: 'Vd (V)',   val: Vd,  set: setVd,  min: 0,    max: 2,     step: 0.05 },
              { label: '±Vcc (V)', val: Vcc, set: setVcc, min: 5,    max: 24,    step: 1, amber: true },
              { label: 'RL (Ω)',   val: RL,  set: setRL,  min: 10,   max: 10000, step: 10 },
              { label: 'C (µF)',   val: C,   set: setC,   min: 1,    max: 10000, step: 10 },
            ].map(({ label, val, set, min, max, step, amber }) => (
              <div key={label}>
                <div className="flex justify-between mb-1">
                  <label className="text-slate-400 text-xs">{label}</label>
                  <span className={`text-xs font-mono ${amber ? 'text-amber-400' : 'text-cyan-400'}`}>{val}</span>
                </div>
                <input type="range" min={min} max={max} step={step} value={val}
                  onChange={(e) => set(parseFloat(e.target.value))}
                  className="w-full mb-1" />
                <input type="number" min={min} max={max} step={step} value={val}
                  onChange={(e) => { const v = parseFloat(e.target.value); if (!isNaN(v)) set(Math.min(max, Math.max(min, v))) }}
                  className="w-full bg-slate-700/60 border border-slate-600 rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-cyan-500" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Result metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <ResultCard label="Average DC Voltage" value={fmt(stats.calc.Vdc, 3)} unit="V" color="green" highlight
          description={entry.precision ? 'No Vd loss (precision)' : `Vd = ${Vd}V applied`} />
        <ResultCard label="Ripple Voltage (est)" value={fmt(stats.rippleV, 4)} unit="V" color="yellow" description="Iload / (k·f·C)" />
        <ResultCard label="Ripple %" value={fmt(stats.ripplePct, 2)} unit="%" color={stats.ripplePct > 20 ? 'red' : 'green'}
          description={stats.ripplePct > 20 ? 'High — increase C or RL' : 'Good smoothing'} />
        <ResultCard label="τ = RL·C" value={fmt(RL * C * 1e-6, 4)} unit="s" color="cyan"
          description={`${RL * C * 1e-6 > 0.02 ? 'Good' : 'Small'} vs period ${fmt(1/f, 4)}s`} />
      </div>

      {/* Chart 1: with vs without filter */}
      <div className="mb-6">
        <WaveformChart data={chartDataComp} lines={compLines}
          title={`Filter Effect — ${entry.label}: Rectified vs Filtered DC`} height={280} />
      </div>

      {/* Chart 2: capacitor sweep */}
      <div className="mb-6">
        <WaveformChart data={chartDataCap} lines={capLines}
          title="Capacitor Sweep — Effect of C on Output Ripple" height={280} />
      </div>

      {/* Explanation */}
      <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5">
        <h3 className="text-slate-200 text-sm font-semibold mb-3">How the Capacitor Filter Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-slate-400">
          <div className="space-y-2">
            <p><span className="text-slate-200 font-medium">Charging phase:</span> During each rectified peak, the capacitor charges rapidly to Vpeak{entry.precision ? ' = Vm (no diode drop — precision advantage)' : ` ≈ Vm − ${entry.type === 'bridge' ? '2' : '1'}×Vd`}. This is peak-detection behavior.</p>
            <p><span className="text-slate-200 font-medium">Discharging phase:</span> Between peaks, the capacitor discharges through RL with τ = RL·C = <span className="text-cyan-400 font-mono">{fmt(RL * C * 1e-6, 4)} s</span>. Larger τ → slower discharge → less ripple.</p>
            <p><span className="text-slate-200 font-medium">Ripple formula ({entry.label}):</span>{' '}
              Vr ≈ Iload / ({entry.type === 'half' ? 'f' : '2f'} · C) = {fmt(stats.calc.Idc, 5)} / ({entry.type === 'half' ? f : 2*f} × {C * 1e-6}) = <span className="text-yellow-400 font-mono">{fmt(stats.rippleV, 4)} V</span>
            </p>
          </div>
          <div className="space-y-2">
            {entry.precision && (
              <p><span className="text-slate-200 font-medium">Precision advantage for filtering:</span> Since Vpeak = Vm (no Vd loss), the capacitor charges to a slightly higher voltage than with a standard diode. This means a marginally higher Vdc and the same ripple equations apply. For low-voltage signals, this difference is significant.</p>
            )}
            <p><span className="text-slate-200 font-medium">Effect of increasing C:</span> Larger C → longer τ → capacitor holds charge better between peaks → smoother DC. The capacitor sweep chart shows this directly.</p>
            <p><span className="text-slate-200 font-medium">Full-wave advantage:</span> FW and Bridge charge the capacitor {entry.type === 'half' ? '(half-wave: once)' : 'twice'} per cycle (ripple freq = {entry.type === 'half' ? f : 2*f} Hz), so ripple is {entry.type === 'half' ? 'twice' : 'half'} compared to half-wave at same C.</p>
            <p><span className="text-slate-200 font-medium">Rule of thumb:</span> For &lt;5% ripple, choose C such that τ = RL·C ≫ 1/{entry.type === 'half' ? 'f' : '2f'} = {fmt(1 / (entry.type === 'half' ? f : 2*f), 4)} s.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
