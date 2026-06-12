import { useState, useMemo } from 'react'
import WaveformChart from '../components/WaveformChart'
import ComparisonTable from '../components/ComparisonTable'
import ResultCard from '../components/ResultCard'
import QualityBadge from '../components/QualityBadge'
import { generateTimeArray, generateACSignal } from '../utils/signalUtils'
import { halfWaveRectify, fullWaveRectify, bridgeRectify,
         precisionHalfWaveRectify, precisionFullWaveRectify } from '../utils/rectifierUtils'
import { calcHalfWave, calcFullWave, calcBridge,
         calcPrecisionHalfWave, calcPrecisionFullWave, fmt } from '../utils/calculationUtils'

const TABS = [
  { id: 'standard',  label: 'Standard Diode' },
  { id: 'precision', label: 'Diode vs Op-Amp' },
]

export default function Comparison() {
  const [activeTab, setActiveTab] = useState('precision')
  const [Vm,  setVm]  = useState(12)
  const [f,   setF]   = useState(50)
  const [Vd,  setVd]  = useState(0.7)
  const [Vcc, setVcc] = useState(15)
  const [RL,  setRL]  = useState(1000)
  const [dur, setDur] = useState(0.08)
  const [pts, setPts] = useState(800)

  const { stdChart, precChart, hw, fw, br, phw, pfw } = useMemo(() => {
    const tArr = generateTimeArray(dur, pts)
    const ac   = generateACSignal(Vm, f, tArr)
    const hwD  = halfWaveRectify(ac, Vd)
    const fwD  = fullWaveRectify(ac, Vd)
    const brD  = bridgeRectify(ac, Vd)
    const phwD = precisionHalfWaveRectify(ac, Vcc, Vd)
    const pfwD = precisionFullWaveRectify(ac, Vcc)

    const stdChart = ac.map(({ t, vin }, i) => ({
      t,
      'AC Input':       vin,
      'Half Wave':      hwD[i].vout,
      'Full Wave (CT)': fwD[i].vout,
      'Bridge':         brD[i].vout,
    }))

    const precChart = ac.map(({ t, vin }, i) => ({
      t,
      'AC Input':          vin,
      'HW Diode':          hwD[i].vout,
      'Precision HW ⊕':   phwD[i].vout,
      'FW Diode':          fwD[i].vout,
      'Precision FW ⊕':   pfwD[i].vout,
    }))

    return {
      stdChart, precChart,
      hw:  calcHalfWave(Vm, Vd, RL),
      fw:  calcFullWave(Vm, Vd, RL),
      br:  calcBridge(Vm, Vd, RL),
      phw: calcPrecisionHalfWave(Vm, RL),
      pfw: calcPrecisionFullWave(Vm, RL),
    }
  }, [Vm, f, Vd, Vcc, RL, dur, pts])

  const stdLines = [
    { key: 'AC Input',       color: '#475569', name: 'AC Input',       dash: '4 2' },
    { key: 'Half Wave',      color: '#60a5fa', name: 'Half Wave' },
    { key: 'Full Wave (CT)', color: '#4ade80', name: 'Full Wave (CT)' },
    { key: 'Bridge',         color: '#c084fc', name: 'Bridge' },
  ]

  const precLines = [
    { key: 'AC Input',        color: '#475569', name: 'AC Input',          dash: '4 2' },
    { key: 'HW Diode',        color: '#60a5fa', name: 'HW Diode',          dash: '4 2' },
    { key: 'Precision HW ⊕', color: '#4ade80', name: 'Precision HW (op-amp)' },
    { key: 'FW Diode',        color: '#c084fc', name: 'FW Diode',           dash: '4 2' },
    { key: 'Precision FW ⊕', color: '#fb923c', name: 'Precision FW (op-amp)' },
  ]

  const stdMetrics = [
    { label: 'Average Vdc',   hw: fmt(hw.Vdc,3),          fw: fmt(fw.Vdc,3),          br: fmt(br.Vdc,3),          unit: 'V'  },
    { label: 'RMS Output',    hw: fmt(hw.Vrms,3),         fw: fmt(fw.Vrms,3),         br: fmt(br.Vrms,3),         unit: 'V'  },
    { label: 'Ripple Factor', hw: fmt(hw.rippleFactor,3), fw: fmt(fw.rippleFactor,3), br: fmt(br.rippleFactor,3), unit: ''   },
    { label: 'Efficiency',    hw: `${hw.efficiency}%`,    fw: `${fw.efficiency}%`,    br: `${br.efficiency}%`,    unit: ''   },
    { label: 'PIV',           hw: fmt(hw.PIV,2),          fw: fmt(fw.PIV,2),          br: fmt(br.PIV,2),          unit: 'V'  },
    { label: 'DC Current',    hw: fmt(hw.Idc*1000,2),     fw: fmt(fw.Idc*1000,2),     br: fmt(br.Idc*1000,2),     unit: 'mA' },
  ]

  const precMetrics = [
    { label: 'Diode Vdc',     diodeHW: fmt(hw.Vdc,3),         precHW: fmt(phw.Vdc,3),  diodeFW: fmt(fw.Vdc,3),         precFW: fmt(pfw.Vdc,3),  unit: 'V' },
    { label: 'RMS Output',    diodeHW: fmt(hw.Vrms,3),        precHW: fmt(phw.Vrms,3), diodeFW: fmt(fw.Vrms,3),        precFW: fmt(pfw.Vrms,3), unit: 'V' },
    { label: 'Ripple Factor', diodeHW: fmt(hw.rippleFactor,3),precHW: '1.21 (same)', diodeFW: fmt(fw.rippleFactor,3),precFW: '0.482 (same)',unit: '' },
    { label: 'Efficiency',    diodeHW: `${hw.efficiency}%`,   precHW: '40.6% (same)',diodeFW: `${fw.efficiency}%`,   precFW: '81.2% (same)',unit: '' },
    { label: 'Vdc gain',      diodeHW: '—', precHW: `+${(((phw.Vdc-hw.Vdc)/hw.Vdc)*100).toFixed(1)}%`, diodeFW: '—', precFW: `+${(((pfw.Vdc-fw.Vdc)/fw.Vdc)*100).toFixed(1)}%`, unit: '' },
    { label: 'Vd loss',       diodeHW: `−${params_Vd(Vd)} V`, precHW: '0 V ✓',      diodeFW: `−${params_Vd(Vd)} V`, precFW: '0 V ✓',        unit: '' },
  ]

  const PARAMS = [
    { label: 'Vm',  val: Vm,  set: setVm,  min: 1,    max: 100,   step: 0.5, unit: 'V'  },
    { label: 'f',   val: f,   set: setF,   min: 1,    max: 1000,  step: 1,   unit: 'Hz' },
    { label: 'Vd',  val: Vd,  set: setVd,  min: 0,    max: 2,     step: 0.05,unit: 'V'  },
    { label: 'Vcc', val: Vcc, set: setVcc, min: 5,    max: 24,    step: 1,   unit: 'V'  },
    { label: 'RL',  val: RL,  set: setRL,  min: 10,   max: 10000, step: 10,  unit: 'Ω'  },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Rectifier Comparison</h1>
          <p className="text-slate-400 text-sm">Standard diode topologies vs precision op-amp circuits</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <QualityBadge type="precision" />
          <QualityBadge type="no-vd-loss" />
          <QualityBadge type="bridge" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 bg-slate-800/60 border border-slate-700 rounded-2xl p-1 w-fit">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            className={`px-5 py-2 text-sm font-medium rounded-xl transition-colors ${
              activeTab === t.id
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white'
            }`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Parameter sliders */}
      <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5 mb-6">
        <h3 className="text-slate-300 text-sm font-medium mb-4">Shared Parameters</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {PARAMS.map(({ label, val, set, min, max, step, unit }) => (
            <div key={label}>
              <div className="flex justify-between mb-1">
                <span className="text-slate-400 text-xs">{label}</span>
                <span className={`text-xs font-mono ${label === 'Vcc' ? 'text-amber-400' : 'text-cyan-400'}`}>
                  {val} <span className="text-slate-600">{unit}</span>
                </span>
              </div>
              <input type="range" min={min} max={max} step={step} value={val}
                onChange={(e) => set(parseFloat(e.target.value))}
                className="w-full" />
            </div>
          ))}
        </div>
      </div>

      {/* ── Standard tab ── */}
      {activeTab === 'standard' && (
        <>
          <div className="mb-6">
            <WaveformChart data={stdChart} lines={stdLines}
              title="Standard Diode Waveforms — Half Wave, Full Wave, Bridge (same parameters)"
              height={320} />
          </div>

          <div className="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden mb-6">
            <div className="px-5 py-3.5 border-b border-slate-700">
              <h3 className="text-slate-300 text-sm font-medium">
                Calculated Metrics — Vm={Vm}V, f={f}Hz, Vd={Vd}V, RL={RL}Ω
              </h3>
            </div>
            <div className="grid grid-cols-4 border-b border-slate-700 bg-slate-800/60">
              <div className="px-5 py-3 text-slate-400 text-xs font-semibold">Metric</div>
              <div className="px-5 py-3 text-blue-400   text-xs font-semibold text-center">Half Wave</div>
              <div className="px-5 py-3 text-green-400  text-xs font-semibold text-center">Full Wave</div>
              <div className="px-5 py-3 text-purple-400 text-xs font-semibold text-center">Bridge</div>
            </div>
            {stdMetrics.map(({ label, hw: h, fw: f2, br: b, unit: u }, i) => (
              <div key={label}
                className={`grid grid-cols-4 border-b border-slate-700/30 hover:bg-slate-700/20 ${i%2===0?'':'bg-slate-800/20'}`}>
                <div className="px-5 py-2.5 text-slate-400 text-xs">{label}</div>
                <div className="px-5 py-2.5 text-blue-300   text-xs text-center font-mono">{h}{u && <span className="text-slate-500 ml-0.5">{u}</span>}</div>
                <div className="px-5 py-2.5 text-green-300  text-xs text-center font-mono">{f2}{u && <span className="text-slate-500 ml-0.5">{u}</span>}</div>
                <div className="px-5 py-2.5 text-purple-300 text-xs text-center font-mono">{b}{u && <span className="text-slate-500 ml-0.5">{u}</span>}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            <div className="bg-blue-500/5 border border-blue-500/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <QualityBadge type="half-wave" />
                <QualityBadge type="high-ripple" />
              </div>
              <ul className="text-xs text-slate-400 space-y-1.5">
                <li>• 1 diode — simplest, cheapest circuit</li>
                <li>• Output only during positive half cycle</li>
                <li>• Vdc = (Vm−Vd)/π ≈ <span className="text-blue-300 font-mono">{fmt(hw.Vdc,3)} V</span></li>
                <li>• High ripple (γ = 1.21), low efficiency (40.6%)</li>
                <li>• PIV = Vm = <span className="text-blue-300 font-mono">{fmt(hw.PIV,2)} V</span></li>
              </ul>
            </div>
            <div className="bg-green-500/5 border border-green-500/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <QualityBadge type="full-wave" />
                <QualityBadge type="center-tapped" />
              </div>
              <ul className="text-xs text-slate-400 space-y-1.5">
                <li>• 2 diodes + center-tapped transformer</li>
                <li>• Both half cycles rectified</li>
                <li>• Vdc = 2(Vm−Vd)/π ≈ <span className="text-green-300 font-mono">{fmt(fw.Vdc,3)} V</span></li>
                <li>• Lower ripple (γ = 0.482), η = 81.2%</li>
                <li>• High PIV = 2Vm = <span className="text-green-300 font-mono">{fmt(fw.PIV,2)} V</span></li>
              </ul>
            </div>
            <div className="bg-purple-500/5 border border-purple-500/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <QualityBadge type="bridge" />
                <QualityBadge type="high-efficiency" />
              </div>
              <ul className="text-xs text-slate-400 space-y-1.5">
                <li>• 4 diodes, no center-tapped transformer</li>
                <li>• Both half cycles rectified (2 drops/path)</li>
                <li>• Vdc = 2(Vm−2Vd)/π ≈ <span className="text-purple-300 font-mono">{fmt(br.Vdc,3)} V</span></li>
                <li>• Low ripple (γ = 0.482), η = 81.2%</li>
                <li>• Low PIV = Vm = <span className="text-purple-300 font-mono">{fmt(br.PIV,2)} V</span></li>
              </ul>
            </div>
          </div>

          <h3 className="text-slate-300 text-sm font-medium mb-3">Complete Comparison Table</h3>
          <ComparisonTable />
        </>
      )}

      {/* ── Precision tab ── */}
      {activeTab === 'precision' && (
        <>
          {/* Summary cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <ResultCard label="Diode HW Vdc"      value={fmt(hw.Vdc,3)}  unit="V" color="blue"   description={`= (Vm−Vd)/π = −${Vd}V loss`} />
            <ResultCard label="Precision HW Vdc"  value={fmt(phw.Vdc,3)} unit="V" color="green"  highlight description="= Vm/π (no loss)" />
            <ResultCard label="Diode FW Vdc"      value={fmt(fw.Vdc,3)}  unit="V" color="purple" description={`= 2(Vm−Vd)/π = −${Vd}V loss`} />
            <ResultCard label="Precision FW Vdc"  value={fmt(pfw.Vdc,3)} unit="V" color="orange" highlight description="= 2Vm/π (no loss)" />
          </div>

          <div className="mb-6">
            <WaveformChart data={precChart} lines={precLines}
              title="Diode vs Precision Op-Amp — Half Wave & Full Wave Comparison"
              height={340} />
          </div>

          {/* Precision comparison table */}
          <div className="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden mb-6">
            <div className="px-5 py-3.5 border-b border-slate-700">
              <h3 className="text-slate-300 text-sm font-medium">
                Diode vs Precision Op-Amp — Vm={Vm}V, Vd={Vd}V, ±Vcc={Vcc}V, RL={RL}Ω
              </h3>
            </div>
            <div className="grid grid-cols-5 border-b border-slate-700 bg-slate-800/60">
              <div className="px-4 py-3 text-slate-400  text-xs font-semibold">Metric</div>
              <div className="px-4 py-3 text-blue-400   text-xs font-semibold text-center">HW Diode</div>
              <div className="px-4 py-3 text-green-400  text-xs font-semibold text-center">Precision HW ⊕</div>
              <div className="px-4 py-3 text-purple-400 text-xs font-semibold text-center">FW Diode</div>
              <div className="px-4 py-3 text-orange-400 text-xs font-semibold text-center">Precision FW ⊕</div>
            </div>
            {precMetrics.map(({ label, diodeHW, precHW, diodeFW, precFW, unit: u }, i) => (
              <div key={label}
                className={`grid grid-cols-5 border-b border-slate-700/30 hover:bg-slate-700/20 ${i%2===0?'':'bg-slate-800/20'}`}>
                <div className="px-4 py-2.5 text-slate-400 text-xs">{label}</div>
                <div className="px-4 py-2.5 text-blue-300   text-xs text-center font-mono">{diodeHW}{u && <span className="text-slate-500 ml-0.5">{u}</span>}</div>
                <div className="px-4 py-2.5 text-green-300  text-xs text-center font-mono">{precHW}{u && <span className="text-slate-500 ml-0.5">{u}</span>}</div>
                <div className="px-4 py-2.5 text-purple-300 text-xs text-center font-mono">{diodeFW}{u && <span className="text-slate-500 ml-0.5">{u}</span>}</div>
                <div className="px-4 py-2.5 text-orange-300 text-xs text-center font-mono">{precFW}{u && <span className="text-slate-500 ml-0.5">{u}</span>}</div>
              </div>
            ))}
          </div>

          {/* Explanation cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <QualityBadge type="precision" />
                <QualityBadge type="no-vd-loss" />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed space-y-1.5">
                <span className="text-slate-200 font-medium block mb-1">Why Precision Rectifiers?</span>
                For small signals (Vm &lt; 2V), a 0.7V diode drop represents 35%+ of the signal — standard rectification is unusable. The op-amp feedback loop forces its output to compensate the drop exactly, so the load always sees Vout = Vin during conduction, regardless of Vd.
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Vdc gain HW: <span className="text-amber-400 font-mono">+{(((phw.Vdc-hw.Vdc)/hw.Vdc)*100).toFixed(1)}%</span> &nbsp;|&nbsp;
                FW: <span className="text-amber-400 font-mono">+{(((pfw.Vdc-fw.Vdc)/fw.Vdc)*100).toFixed(1)}%</span>
              </p>
            </div>
            <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <QualityBadge type="bridge" />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                <span className="text-slate-200 font-medium block mb-1">When to use standard bridge instead?</span>
                For high-voltage mains rectification (120V/230V AC), the 1.4V bridge drop is &lt;0.6% of Vpeak — op-amp precision is unnecessary overhead. Op-amps also have current drive limits (~20mA), unsuitable for power supplies. Bridge wins for high-power; precision op-amp wins for measurement and low-voltage signal conditioning.
              </p>
            </div>
          </div>

          <h3 className="text-slate-300 text-sm font-medium mb-3">Complete Topology Reference</h3>
          <ComparisonTable />
        </>
      )}
    </div>
  )
}

// Helper to display Vd cleanly
function params_Vd(Vd) { return (+Vd).toFixed(2) }
