const COLOR = {
  cyan:   'text-cyan-400',
  green:  'text-green-400',
  yellow: 'text-yellow-400',
  red:    'text-red-400',
  blue:   'text-blue-400',
  purple: 'text-purple-400',
  orange: 'text-orange-400',
  indigo: 'text-indigo-400',
}

/**
 * ResultCard — metric display card
 */
export default function ResultCard({ label, value, unit, description, color = 'cyan', highlight = false }) {
  return (
    <div className={`rounded-xl p-4 border transition-colors ${
      highlight
        ? 'bg-cyan-500/10 border-cyan-500/40'
        : 'bg-slate-800/50 border-slate-700/70 hover:border-slate-600'
    }`}>
      <p className="text-slate-400 text-xs font-medium mb-1 truncate">{label}</p>
      <div className="flex items-baseline gap-1 flex-wrap">
        <span className={`text-2xl font-bold font-mono leading-none ${COLOR[color] ?? 'text-white'}`}>
          {value}
        </span>
        {unit && <span className="text-slate-500 text-sm">{unit}</span>}
      </div>
      {description && (
        <p className="text-slate-500 text-xs mt-1.5 leading-snug">{description}</p>
      )}
    </div>
  )
}
