import {
  ComposedChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ReferenceLine, ResponsiveContainer,
} from 'recharts'

const fmtT = (t) => `${(t * 1000).toFixed(1)} ms`

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 text-xs shadow-xl">
      <p className="text-slate-400 mb-2">t = {fmtT(label)}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="font-mono">
          {p.name}: {parseFloat(p.value).toFixed(3)} V
        </p>
      ))}
    </div>
  )
}

/**
 * WaveformChart — Recharts line chart for waveform visualization
 *
 * @param {object[]} data   - array of objects with a `t` key + voltage keys
 * @param {object[]} lines  - [{ key, color, name, dash }]
 * @param {string}   title
 * @param {number}   height
 */
export default function WaveformChart({ data, lines, title, height = 300 }) {
  // Downsample for performance: show at most 1500 pts in the chart
  const chartData = data.length > 1500
    ? data.filter((_, i) => i % Math.ceil(data.length / 1500) === 0)
    : data

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5">
      {title && <h3 className="text-slate-300 text-sm font-medium mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis
            dataKey="t"
            tickFormatter={fmtT}
            stroke="#475569"
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            label={{ value: 'Time', position: 'insideBottom', offset: -12, fill: '#64748b', fontSize: 11 }}
          />
          <YAxis
            stroke="#475569"
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            label={{ value: 'Voltage (V)', angle: -90, position: 'insideLeft', offset: 12, fill: '#64748b', fontSize: 11 }}
            width={50}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: 12, paddingTop: 8, color: '#94a3b8' }}
            formatter={(v) => <span style={{ color: '#94a3b8' }}>{v}</span>}
          />
          <ReferenceLine y={0} stroke="#334155" strokeDasharray="4 2" />
          {lines.map(({ key, color, name, dash }) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={color}
              name={name}
              dot={false}
              strokeWidth={1.8}
              strokeDasharray={dash}
              isAnimationActive={false}
              connectNulls
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
