import { useState, useMemo } from 'react'
import SidebarControls from '../components/SidebarControls'
import WaveformChart from '../components/WaveformChart'
import ResultCard from '../components/ResultCard'
import CircuitDiagram from '../components/CircuitDiagram'
import ParameterTable from '../components/ParameterTable'
import QualityBadge from '../components/QualityBadge'
import { generateTimeArray, generateACSignal } from '../utils/signalUtils'
import { halfWaveRectify, precisionHalfWaveRectify } from '../utils/rectifierUtils'
import { applyCapacitorFilter, calcRippleVoltage, calcRipplePercent } from '../utils/filterUtils'
import { calcHalfWave, calcPrecisionHalfWave, fmt } from '../utils/calculationUtils'
import { exportJSON, exportCSV, buildExportData } from '../utils/exportUtils'

const DEFAULTS = {
  Vm: 12, f: 50, Vd: 0.7, RL: 1000, C: 1000,
  Vcc: 15, duration: 0.1, points: 1000, filterEnabled: false,
}

export default function HalfWaveRectifier() {
  const [params, setParams] = useState(DEFAULTS)

  const { chartData, calcDiode, calcPrec, rippleV, ripplePct } = useMemo(() => {
    const C_F   = params.C * 1e-6
    const tArr  = generateTimeArray(params.duration, params.points)
    const ac    = generateACSignal(params.Vm, params.f, tArr)

    // Standard diode rectifier output
    const diodeRect = halfWaveRectify(ac, params.Vd)

    // Precision op-amp rectifier output (no Vd loss)
    const precRect  = precisionHalfWaveRectify(ac, params.Vcc, params.Vd)

    // Apply filter to precision output if enabled
    const filtPrec  = params.filterEnabled
      ? applyCapacitorFilter(precRect, C_F, params.RL)
      : precRect.map((d) => ({ ...d, vfilt: d.vout }))

    const calcDiode = calcHalfWave(params.Vm, params.Vd, params.RL)
    const calcPrec  = calcPrecisionHalfWave(params.Vm, params.RL)
    const rippleV   = calcRippleVoltage(calcPrec.Vdc, params.RL, params.f, C_F, 'half')
    const ripplePct = calcRipplePercent(rippleV, calcPrec.Vdc)

    const chartData = filtPrec.map((d, i) => ({
      t: d.t,
      'AC Input':             d.vin,
      'Diode (w/ Vd drop)':   diodeRect[i].vout,
      'Precision Op-Amp':     d.vout,
      ...(params.filterEnabled ? { 'Filtered DC': d.vfilt } : {}),
    }))

    return { chartData, calcDiode, calcPrec, rippleV, ripplePct }
  }, [params])

  const lines = [
    { key: 'AC Input',            color: '#475569', name: 'AC Input',            dash: '4 2' },
    { key: 'Diode (w/ Vd drop)',  color: '#f87171', name: `Diode (−${params.Vd}V)` },
    { key: 'Precision Op-Amp',    color: '#4ade80', name: 'Precision Op-Amp' },
    ...(params.filterEnabled
      ? [{ key: 'Filtered DC', color: '#fb923c', name: 'Filtered DC', dash: '6 2' }]
      : []),
  ]

  const vdcGain = calcPrec.Vdc > 0
    ? (((calcPrec.Vdc - calcDiode.Vdc) / calcDiode.Vdc) * 100).toFixed(1)
    : '0'

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Precision Half-Wave Rectifier</h1>
          <p className="text-slate-400 text-sm">Op-Amp + Diode feedback loop — eliminates Vd drop from output</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <QualityBadge type="half-wave" />
          <QualityBadge type="precision" />
          <QualityBadge type="no-vd-loss" />
          {params.filterEnabled && <QualityBadge type="filter-on" />}
          <button onClick={() => exportJSON(buildExportData(params, calcPrec, 'Precision Half Wave'), 'precision_hw_results.json')}
            className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1.5 rounded-lg transition-colors">
            ↓ JSON
          </button>
          <button onClick={() => exportCSV(chartData.slice(0, 500), 'precision_hw_waveform.csv')}
            className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1.5 rounded-lg transition-colors">
            ↓ CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <SidebarControls params={params} onChange={setParams} showVcc={true} />
        </div>

        {/* Main */}
        <div className="lg:col-span-3 space-y-6">

          {/* Op-Amp advantage banner */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl px-5 py-3 flex flex-wrap items-center gap-4">
            <div>
              <p className="text-amber-400 text-xs font-semibold">Op-Amp Advantage</p>
              <p className="text-slate-300 text-xs mt-0.5">
                Precision op-amp output: <span className="text-green-400 font-mono font-bold">{fmt(calcPrec.Vdc, 3)} V</span> &nbsp;vs&nbsp;
                Diode-only: <span className="text-red-400 font-mono font-bold">{fmt(calcDiode.Vdc, 3)} V</span>
                <span className="text-amber-400 ml-2">(+{vdcGain}% better Vdc)</span>
              </p>
            </div>
            <p className="text-slate-500 text-xs ml-auto">
              Op-amp drives output {params.Vd}V higher to compensate D1 drop. Load sees Vout = Vin.
            </p>
          </div>

          {/* Waveform */}
          <WaveformChart
            data={chartData}
            lines={lines}
            title="Precision Half-Wave — Op-Amp vs Standard Diode Comparison"
          />

          {/* Result cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Precision op-amp results */}
            <ResultCard label="Precision Vdc" value={fmt(calcPrec.Vdc, 3)} unit="V"
              color="green" highlight description="Vdc = Vm/π (no Vd loss)" />
            <ResultCard label="Precision Vrms" value={fmt(calcPrec.Vrms, 3)} unit="V"
              color="cyan" description="Vrms = Vm/2" />
            <ResultCard label="Diode Vdc (ref)" value={fmt(calcDiode.Vdc, 3)} unit="V"
              color="red" description={`Vdc = (Vm−Vd)/π = −${params.Vd}V loss`} />
            <ResultCard label="Vdc Improvement" value={`+${vdcGain}`} unit="%"
              color="orange" description="Op-amp gain over diode alone" />
            <ResultCard label="Ripple Factor (γ)" value={fmt(calcPrec.rippleFactor, 2)} unit=""
              color="yellow" description="Theoretical: 1.21" />
            <ResultCard label="Efficiency (η)" value={fmt(calcPrec.efficiency, 1)} unit="%"
              color="blue" description="40.6% (half-wave topology)" />
            <ResultCard label="Op-Amp Supply" value={`±${params.Vcc}`} unit="V"
              color="orange" description="Rail limits output" />
            <ResultCard label="PIV (feedback D1)" value={fmt(calcPrec.PIV, 2)} unit="V"
              color="red" description="Up to 2Vm in reverse" />
            {params.filterEnabled && (
              <ResultCard label="Ripple Voltage" value={fmt(rippleV, 4)} unit="V"
                color="yellow" description={`${fmt(ripplePct, 1)}% of Vdc`} />
            )}
          </div>

          {/* Circuit + table */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CircuitDiagram type="precision-half" Vd={params.Vd} Vcc={params.Vcc}
              C={params.C} filterEnabled={params.filterEnabled} />
            <ParameterTable params={params} calculations={calcPrec} />
          </div>

          {/* Technical analysis */}
          <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5">
            <h3 className="text-slate-200 text-sm font-semibold mb-3">How the Precision Rectifier Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-slate-400">
              <div className="space-y-2">
                <p><span className="text-slate-200 font-medium">Standard diode problem:</span> A regular diode drops Vd = {params.Vd}V. For a {params.Vm}V peak signal, Vout_peak = {fmt(calcDiode.Vpeak, 3)}V. For small signals (e.g., 1V), a 0.7V drop makes rectification unusable.</p>
                <p><span className="text-slate-200 font-medium">Op-amp compensation:</span> The op-amp detects the voltage at the (+) input and drives its output {params.Vd}V higher than needed, exactly compensating D1's drop. The feedback loop forces Vout = Vin during positive half cycles.</p>
                <p><span className="text-slate-200 font-medium">Positive half (Vin &gt; 0):</span> Op-amp drives output to Vin + Vd. D1 conducts. Feedback closes. Vout = Vin exactly (no loss).</p>
              </div>
              <div className="space-y-2">
                <p><span className="text-slate-200 font-medium">Negative half (Vin &lt; 0):</span> Op-amp output goes to −Vcc = −{params.Vcc}V. D1 reverse biases and blocks. Vout = 0 (via RL to GND). Op-amp saturates but doesn't damage D1.</p>
                <p><span className="text-slate-200 font-medium">Precision Vdc = Vm/π = <span className="text-green-400 font-mono">{fmt(calcPrec.Vdc, 3)}V</span></span> vs diode only: (Vm−Vd)/π = <span className="text-red-400 font-mono">{fmt(calcDiode.Vdc, 3)}V</span>. Improvement = <span className="text-amber-400 font-mono">+{vdcGain}%</span>.</p>
                <p><span className="text-slate-200 font-medium">PIV of D1 = 2Vm = {fmt(calcPrec.PIV, 2)}V</span> — when Vin is at its negative peak, D1 sees Vm + Vcc across it. Choose D1 rating accordingly.</p>
                {params.filterEnabled && (
                  <p><span className="text-slate-200 font-medium">With C = {params.C}µF filter:</span> τ = RL×C = {fmt(params.RL * params.C * 1e-6, 4)}s. Ripple ≈ <span className="text-yellow-400 font-mono">{fmt(rippleV, 4)}V ({fmt(ripplePct, 1)}%)</span>.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
