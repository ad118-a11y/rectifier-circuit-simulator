import { useState, useMemo } from 'react'
import SidebarControls from '../components/SidebarControls'
import WaveformChart from '../components/WaveformChart'
import ResultCard from '../components/ResultCard'
import CircuitDiagram from '../components/CircuitDiagram'
import ParameterTable from '../components/ParameterTable'
import QualityBadge from '../components/QualityBadge'
import { generateTimeArray, generateACSignal } from '../utils/signalUtils'
import { fullWaveRectify, precisionFullWaveRectify } from '../utils/rectifierUtils'
import { applyCapacitorFilter, calcRippleVoltage, calcRipplePercent } from '../utils/filterUtils'
import { calcFullWave, calcPrecisionFullWave, fmt } from '../utils/calculationUtils'
import { exportJSON, exportCSV, buildExportData } from '../utils/exportUtils'

const DEFAULTS = {
  Vm: 12, f: 50, Vd: 0.7, RL: 1000, C: 1000,
  Vcc: 15, duration: 0.1, points: 1000, filterEnabled: false,
}

export default function FullWaveRectifier() {
  const [params, setParams] = useState(DEFAULTS)

  const { chartData, calcDiode, calcPrec, rippleV, ripplePct } = useMemo(() => {
    const C_F      = params.C * 1e-6
    const tArr     = generateTimeArray(params.duration, params.points)
    const ac       = generateACSignal(params.Vm, params.f, tArr)
    const diodeRect = fullWaveRectify(ac, params.Vd)
    const precRect  = precisionFullWaveRectify(ac, params.Vcc)
    const filtPrec  = params.filterEnabled
      ? applyCapacitorFilter(precRect, C_F, params.RL)
      : precRect.map((d) => ({ ...d, vfilt: d.vout }))

    const calcDiode = calcFullWave(params.Vm, params.Vd, params.RL)
    const calcPrec  = calcPrecisionFullWave(params.Vm, params.RL)
    const rippleV   = calcRippleVoltage(calcPrec.Vdc, params.RL, params.f, C_F, 'full')
    const ripplePct = calcRipplePercent(rippleV, calcPrec.Vdc)

    const chartData = filtPrec.map((d, i) => ({
      t: d.t,
      'AC Input':            d.vin,
      'Diode (w/ Vd drop)':  diodeRect[i].vout,
      'Precision Op-Amp':    d.vout,
      ...(params.filterEnabled ? { 'Filtered DC': d.vfilt } : {}),
    }))
    return { chartData, calcDiode, calcPrec, rippleV, ripplePct }
  }, [params])

  const lines = [
    { key: 'AC Input',            color: '#475569', name: 'AC Input',           dash: '4 2' },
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
          <h1 className="text-2xl font-bold text-white mb-1">Precision Full-Wave Rectifier</h1>
          <p className="text-slate-400 text-sm">Absolute-Value Op-Amp circuit (2 op-amps) — perfect |Vin| output</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <QualityBadge type="full-wave" />
          <QualityBadge type="precision" />
          <QualityBadge type="no-vd-loss" />
          <QualityBadge type="high-efficiency" />
          {params.filterEnabled && <QualityBadge type="filter-on" />}
          <button onClick={() => exportJSON(buildExportData(params, calcPrec, 'Precision Full Wave'), 'precision_fw_results.json')}
            className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1.5 rounded-lg transition-colors">
            ↓ JSON
          </button>
          <button onClick={() => exportCSV(chartData.slice(0, 500), 'precision_fw_waveform.csv')}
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

          {/* Op-Amp advantage banner */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl px-5 py-3 flex flex-wrap items-center gap-4">
            <div>
              <p className="text-amber-400 text-xs font-semibold">Op-Amp Absolute-Value Circuit</p>
              <p className="text-slate-300 text-xs mt-0.5">
                Precision output Vdc: <span className="text-green-400 font-mono font-bold">{fmt(calcPrec.Vdc, 3)} V</span> &nbsp;vs&nbsp;
                Diode-only: <span className="text-red-400 font-mono font-bold">{fmt(calcDiode.Vdc, 3)} V</span>
                <span className="text-amber-400 ml-2">(+{vdcGain}% better)</span>
              </p>
            </div>
            <p className="text-slate-500 text-xs ml-auto">
              vout(t) = |vin(t)| — both halves appear without any diode voltage loss.
            </p>
          </div>

          <WaveformChart
            data={chartData}
            lines={lines}
            title="Precision Full-Wave — Op-Amp Absolute Value vs Standard Diode"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ResultCard label="Precision Vdc" value={fmt(calcPrec.Vdc, 3)} unit="V"
              color="green" highlight description="Vdc = 2Vm/π (no Vd loss)" />
            <ResultCard label="Precision Vrms" value={fmt(calcPrec.Vrms, 3)} unit="V"
              color="cyan" description="Vrms = Vm/√2" />
            <ResultCard label="Diode Vdc (ref)" value={fmt(calcDiode.Vdc, 3)} unit="V"
              color="red" description={`= 2(Vm−Vd)/π, −${params.Vd}V loss`} />
            <ResultCard label="Vdc Improvement" value={`+${vdcGain}`} unit="%"
              color="orange" description="Op-amp gain over diode alone" />
            <ResultCard label="Ripple Factor (γ)" value={fmt(calcPrec.rippleFactor, 3)} unit=""
              color="yellow" description="Theoretical: 0.482" />
            <ResultCard label="Efficiency (η)" value={fmt(calcPrec.efficiency, 1)} unit="%"
              color="green" description="Theoretical: 81.2%" />
            <ResultCard label="Ripple Frequency" value={`${params.f * 2}`} unit="Hz"
              color="cyan" description={`2f = ${params.f}×2`} />
            <ResultCard label="Op-Amp Supply" value={`±${params.Vcc}`} unit="V"
              color="orange" description="Both op-amps use ±Vcc" />
            {params.filterEnabled && (
              <ResultCard label="Ripple Voltage" value={fmt(rippleV, 4)} unit="V"
                color="yellow" description={`${fmt(ripplePct, 1)}% of Vdc`} />
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CircuitDiagram type="precision-full" Vd={params.Vd} Vcc={params.Vcc}
              C={params.C} filterEnabled={params.filterEnabled} />
            <ParameterTable params={params} calculations={calcPrec} />
          </div>

          {/* Technical analysis */}
          <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5">
            <h3 className="text-slate-200 text-sm font-semibold mb-3">How the Precision Full-Wave Rectifier Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-slate-400">
              <div className="space-y-2">
                <p><span className="text-slate-200 font-medium">Two-stage design:</span> Stage 1 is an inverting precision half-wave rectifier (gives −Vin for Vin &gt; 0, 0 otherwise). Stage 2 is a summing amplifier that combines Vin and the Stage 1 output to produce |Vin|.</p>
                <p><span className="text-slate-200 font-medium">True absolute value:</span> Vout(t) = |Vin(t)| for all t. Both the positive and negative half cycles appear at the output with no diode voltage drop.</p>
                <p><span className="text-slate-200 font-medium">Precision Vdc = 2Vm/π = <span className="text-green-400 font-mono">{fmt(calcPrec.Vdc, 3)}V</span></span> vs diode-only 2(Vm−Vd)/π = <span className="text-red-400 font-mono">{fmt(calcDiode.Vdc, 3)}V</span>.</p>
              </div>
              <div className="space-y-2">
                <p><span className="text-slate-200 font-medium">Ripple frequency = 2f = {params.f * 2}Hz.</span> Output pulsates twice per input cycle. Easier to filter than half-wave (same frequency advantage as regular full-wave).</p>
                <p><span className="text-slate-200 font-medium">No center-tapped transformer needed.</span> Unlike the 2-diode CT full-wave, this circuit works with a standard AC source and two op-amps.</p>
                <p><span className="text-slate-200 font-medium">Ideal for precision AC measurement circuits</span> (true RMS-to-DC converters, audio peak detectors, instrumentation amplifiers) where the 0.7V diode drop would cause significant error at small signal levels.</p>
                {params.filterEnabled && (
                  <p><span className="text-slate-200 font-medium">Filter (C = {params.C}µF):</span> Ripple ≈ Iload/(2fC) = <span className="text-yellow-400 font-mono">{fmt(rippleV, 4)}V ({fmt(ripplePct, 1)}%)</span>. Better than half-wave at same C due to double ripple frequency.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
