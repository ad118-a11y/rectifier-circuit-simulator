import { projectInfo } from '../data/projectInfo'
import SystemFlow from '../components/SystemFlow'
import QualityBadge from '../components/QualityBadge'

export default function About() {
  const { title, fullTitle, objective, technologies, concepts, formulas, futureScope } = projectInfo

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      {/* Hero */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
        <p className="text-slate-400 text-sm">{fullTitle}</p>
      </div>

      {/* Objective */}
      <section className="bg-slate-800/40 border border-slate-700 rounded-2xl p-6">
        <h2 className="text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-3">Objective</h2>
        <p className="text-slate-300 text-sm leading-relaxed">{objective}</p>
      </section>

      {/* System Flow */}
      <section className="bg-slate-800/40 border border-slate-700 rounded-2xl p-6">
        <h2 className="text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-4">System Flow</h2>
        <SystemFlow />
      </section>

      {/* Formulas */}
      <section className="bg-slate-800/40 border border-slate-700 rounded-2xl p-6">
        <h2 className="text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-4">Key Formulas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {formulas.map(({ label, expr }) => (
            <div key={label} className="flex items-start gap-3 bg-slate-900/50 rounded-xl px-4 py-3">
              <div className="text-slate-500 text-xs mt-0.5 shrink-0">→</div>
              <div>
                <p className="text-slate-400 text-xs">{label}</p>
                <p className="text-cyan-300 font-mono text-sm mt-0.5">{expr}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section className="bg-slate-800/40 border border-slate-700 rounded-2xl p-6">
        <h2 className="text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-4">Technology Stack</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {technologies.map(({ name, role }) => (
            <div key={name} className="flex items-center gap-3 bg-slate-900/50 rounded-xl px-4 py-3">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
              <div>
                <span className="text-white text-sm font-medium">{name}</span>
                <span className="text-slate-500 text-xs ml-2">— {role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Concepts */}
      <section className="bg-slate-800/40 border border-slate-700 rounded-2xl p-6">
        <h2 className="text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-4">Electronics Concepts Covered</h2>
        <div className="flex flex-wrap gap-2">
          {concepts.map((c) => (
            <span key={c} className="text-xs bg-slate-700/60 border border-slate-600 text-slate-300 px-3 py-1.5 rounded-full">
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* Real-world relevance */}
      <section className="bg-slate-800/40 border border-slate-700 rounded-2xl p-6">
        <h2 className="text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-3">Real-World Relevance</h2>
        <div className="text-slate-400 text-sm leading-relaxed space-y-2">
          <p>Rectifier circuits are fundamental building blocks in virtually every electronic device that runs on DC power from an AC source — from mobile phone chargers and laptop power adapters, to industrial power supplies and motor drives.</p>
          <p>Standard diode rectifiers are sufficient for high-voltage applications (mains rectification at 120V/230V) where the 0.7V diode drop is negligible. However, for low-voltage signal conditioning — audio peak detection, AC measurement circuits, instrumentation amplifiers, and sensor signal processing — the 0.7V drop can represent 10%–50% of the signal, making standard diodes unusable.</p>
          <p>Precision op-amp rectifiers solve this by using the op-amp's high open-loop gain to actively compensate the diode drop via the feedback loop. The op-amp drives its output exactly Vd higher than needed, so the load always sees Vout = Vin during conduction. This is the foundation of true RMS-to-DC converters, precision peak detectors, and AC voltmeters used in test and measurement equipment.</p>
        </div>
      </section>

      {/* Future Scope */}
      <section className="bg-slate-800/40 border border-slate-700 rounded-2xl p-6">
        <h2 className="text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-4">Future Scope</h2>
        <div className="space-y-2">
          {futureScope.map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-sm text-slate-400">
              <span className="w-5 h-5 rounded-full bg-slate-700 border border-slate-600 text-xs flex items-center justify-center text-slate-500 shrink-0">
                {i + 1}
              </span>
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Badges */}
      <div className="flex flex-wrap justify-center gap-2 pb-4">
        <QualityBadge type="precision" />
        <QualityBadge type="opamp" />
        <QualityBadge type="no-vd-loss" />
        <QualityBadge type="half-wave" />
        <QualityBadge type="full-wave" />
        <QualityBadge type="bridge" />
        <QualityBadge type="filter-on" />
        <QualityBadge type="high-efficiency" />
      </div>
    </div>
  )
}
