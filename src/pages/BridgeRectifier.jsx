import { useState, useMemo } from 'react'
import SidebarControls from '../components/SidebarControls'
import WaveformChart from '../components/WaveformChart'
import ResultCard from '../components/ResultCard'
import CircuitDiagram from '../components/CircuitDiagram'
import ParameterTable from '../components/ParameterTable'
import QualityBadge from '../components/QualityBadge'
import { generateTimeArray, generateACSignal } from '../utils/signalUtils'
import { bridgeRectify, precisionFullWaveRectify } from '../utils/rectifierUtils'
import { applyCapacitorFilter, calcRippleVoltage, calcRipplePercent } from '../utils/filterUtils'
import { calcBridge, calcPrecisionFullWave, fmt } from '../utils/calculationUtils'
import { exportJSON, exportCSV, buildExportData } from '../utils/exportUtils'

const DEFAULTS = {
  Vm: 12, f: 50, Vd: 0.7, RL: 1000, C: 1000,
  Vcc: 15, duration: 0.1, points: 1000, filterEnabled: false,
}

export default function BridgeRectifier() {
  const [params, setParams] = useState(DEFAULTS)

  const { chartData, calc, calcPrec, rippleV, ripplePct } = useMemo(() => {
    const C_F  = params.C * 1e-6
    const tArr = generateTimeArray(params.duration, params.points)
    const ac   = generateACSignal(params.Vm, params.f, tArr)
    const rect = bridgeRectify(ac, params.Vd)
    const prec = precisionFullWaveRectify(ac, params.Vcc)  // precision FW for comparison
    const filt = params.filterEnabled
      ? applyCapacitorFilter(rect, C_F, params.RL)
      : rect.map((d) => ({ ...d, vfilt: d.vout }))

    const calc      = calcBridge(params.Vm, params.Vd, params.RL)
    const calcPrec  = calcPrecisionFullWave(params.Vm, params.RL)
    const rippleV   = calcRippleVoltage(calc.Vdc, params.RL, params.f, C_F, 'bridge')
    const ripplePct = calcRipplePercent(rippleV, calc.Vdc)

    const chartData = filt.map((d, i) => ({
      t: d.t,
      'AC Input':           d.vin,
      'Bridge Output':      d.vout,
      'Precision Op-Amp ⊕': prec[i].vout,
      ...(params.filterEnabled ? { 'Filtered DC': d.vfilt } : {}),
    }))
    return { chartData, calc, calcPrec, rippleV, ripplePct }
  }, [params])

  const lines = [
    { key: 'AC Input',           color: '#475569', name: 'AC Input',              dash: '4 2' },
    { key: 'Bridge Output',      color: '#c084fc', name: 'Bridge (2×Vd drop)' },
    { key: 'Precision Op-Amp ⊕', color: '#4ade80', name: 'Precision Op-Amp (ref)', dash: '5 2' },
    ...(params.filterEnabled
      ? [{ key: 'Filtered DC', color: '#fb923c', name: 'Filtered DC', dash: '6 2' }]
      : []),
  ]

  const vdcDiff = (calcPrec.Vdc - calc.Vdc).toFixed(3)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Bridge Rectifier</h1>
          <p className="text-slate-400 text-sm">4-diode bridge — both half cycles, no center-tapped transformer</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <QualityBadge type="bridge" />
          <QualityBadge type="low-ripple" />
          <QualityBadge type="high-efficiency" />
          {params.filterEnabled && <QualityBadge type="filter-on" />}
          <button onClick={() => exportJSON(buildExportData(params, calc, 'Bridge'), 'bridge_results.json')}
            className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1.5 rounded-lg transition-colors">
            ↓ JSON
          </button>
          <button onClick={() => exportCSV(chartData.slice(0, 500), 'bridge_waveform.csv')}
            className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1.5 rounded-lg transition-colors">
            ↓ CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <SidebarControls params={params} onChange={setParams} showVcc={true} />
        </div>

        <div className="lg:col-span-3 space-y-6">

          {/* Info banner comparing to precision */}
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-2xl px-5 py-3">
            <p className="text-purple-400 text-xs font-semibold mb-1">Bridge vs Precision Op-Amp (Full-Wave)</p>
            <div className="flex flex-wrap gap-6 text-xs text-slate-400">
              <span>Bridge Vdc: <span className="text-purple-300 font-mono font-semibold">{fmt(calc.Vdc, 3)}V</span> (−2×Vd = −{(2*params.Vd).toFixed(2)}V loss)</span>
              <span>Precision Vdc: <span className="text-green-400 font-mono font-semibold">{fmt(calcPrec.Vdc, 3)}V</span> (no drop)</span>
              <span>Difference: <span className="text-amber-400 font-mono">+{vdcDiff}V</span> with precision op-amp</span>
            </div>
          </div>

          <WaveformChart
            data={chartData}
            lines={lines}
            title="Bridge Rectifier — 4-Diode Output vs Precision Op-Amp Reference"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ResultCard label="Average DC Voltage" value={fmt(calc.Vdc, 3)} unit="V"
              color="purple" highlight description="Vdc = 2Vpeak/π" />
            <ResultCard label="RMS Output" value={fmt(calc.Vrms, 3)} unit="V"
              color="cyan" description="Vrms = Vpeak/√2" />
            <ResultCard label="Ripple Factor (γ)" value={fmt(calc.rippleFactor, 3)} unit=""
              color="yellow" description="Theoretical: 0.482" />
            <ResultCard label="Efficiency (η)" value={fmt(calc.efficiency, 1)} unit="%"
              color="green" description="Theoretical: 81.2%" />
            <ResultCard label="PIV per Diode" value={fmt(calc.PIV, 2)} unit="V"
              color="red" description="PIV = Vm (lowest of all)" />
            <ResultCard label="DC Load Current" value={fmt(calc.Idc * 1000, 2)} unit="mA"
              color="indigo" description="Idc = Vdc / RL" />
            <ResultCard label="Peak Output" value={fmt(calc.Vpeak, 3)} unit="V"
              color="cyan" description={`Vm − 2Vd = ${params.Vm} − ${(2*params.Vd).toFixed(2)}`} />
            {params.filterEnabled && (
              <ResultCard label="Ripple Voltage" value={fmt(rippleV, 4)} unit="V"
                color="orange" description={`${fmt(ripplePct, 1)}% of Vdc`} />
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CircuitDiagram type="bridge" Vd={params.Vd} Vcc={params.Vcc}
              C={params.C} filterEnabled={params.filterEnabled} />
            <ParameterTable params={params} calculations={calc} />
          </div>

          {/* Technical analysis */}
          <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5">
            <h3 className="text-slate-200 text-sm font-semibold mb-3">Technical Analysis</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-slate-400">
              <div className="space-y-2">
                <p><span className="text-slate-200 font-medium">4-diode bridge:</span> During positive half (Vin &gt; 0): D1 and D4 conduct. During negative half: D2 and D3 conduct. Always 2 diodes in series → 2×Vd = {(2*params.Vd).toFixed(2)}V drop.</p>
                <p><span className="text-slate-200 font-medium">Bridge vs Center-Tapped FW:</span> Same efficiency and ripple, but lower PIV = Vm (vs 2Vm for CT). No center-tapped transformer needed — a major practical advantage.</p>
                <p><span className="text-slate-200 font-medium">vs Precision Op-Amp:</span> Bridge loses 2×Vd = {(2*params.Vd).toFixed(2)}V per half cycle. Precision FW (op-amp) loses nothing. Difference = <span className="text-amber-400 font-mono">+{vdcDiff}V Vdc</span> with op-amp.</p>
              </div>
              <div className="space-y-2">
                <p><span className="text-slate-200 font-medium">When to prefer bridge over precision:</span> High-power / high-current applications where op-amp current drive limits are a concern. Standard mains rectifiers (120/230V AC) where 1.4V total drop is negligible vs input. Simpler, cheaper circuit — just 4 diodes.</p>
                <p><span className="text-slate-200 font-medium">When to prefer precision op-amp:</span> Low-voltage signals (under 5V) where Vd loss is a large % of signal. Instrumentation, audio measurement, low-power sensor rectification.</p>
                {params.filterEnabled && (
                  <p><span className="text-slate-200 font-medium">Filter (C = {params.C}µF):</span> Ripple ≈ Iload/(2fC) = <span className="text-yellow-400 font-mono">{fmt(rippleV, 4)}V ({fmt(ripplePct, 1)}%)</span>.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
