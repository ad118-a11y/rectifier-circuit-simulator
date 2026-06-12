import { fmt } from '../utils/calculationUtils'

export default function ParameterTable({ params, calculations }) {
  const rows = [
    { label: 'Peak Input Voltage (Vm)',  val: fmt(params.Vm, 1),           unit: 'V' },
    { label: 'Frequency (f)',            val: fmt(params.f, 0),            unit: 'Hz' },
    { label: 'Diode Drop (Vd)',          val: fmt(params.Vd, 2),           unit: 'V' },
    { label: 'Load Resistance (RL)',     val: fmt(params.RL, 0),           unit: 'Ω' },
    { label: '─',                        val: '',                           unit: '' },
    { label: 'Peak Output Voltage',      val: fmt(calculations.Vpeak, 3),  unit: 'V' },
    { label: 'Average DC Voltage (Vdc)', val: fmt(calculations.Vdc, 3),    unit: 'V' },
    { label: 'RMS Output Voltage',       val: fmt(calculations.Vrms, 3),   unit: 'V' },
    { label: 'DC Load Current (Idc)',    val: fmt(calculations.Idc * 1000, 2), unit: 'mA' },
    { label: 'Ripple Factor (γ)',        val: fmt(calculations.rippleFactor, 3), unit: '' },
    { label: 'Efficiency (η)',           val: fmt(calculations.efficiency, 1), unit: '%' },
    { label: 'Peak Inverse Voltage',     val: fmt(calculations.PIV, 2),    unit: 'V' },
    { label: 'DC Output Power',          val: fmt(calculations.Pdc * 1000, 2), unit: 'mW' },
  ]

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-700">
        <h3 className="text-slate-300 text-sm font-medium">Parameter Summary</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <tbody>
            {rows.map(({ label, val, unit }, i) =>
              label === '─' ? (
                <tr key={i}><td colSpan={2} className="py-0"><hr className="border-slate-700/40 mx-5" /></td></tr>
              ) : (
                <tr key={label} className="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors">
                  <td className="px-5 py-2.5 text-slate-400">{label}</td>
                  <td className="px-5 py-2.5 text-right font-mono">
                    <span className="text-white">{val}</span>
                    {unit && <span className="text-slate-500 ml-1">{unit}</span>}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
