/** SVG circuit diagrams for diode and op-amp rectifier circuits */

/* ─── Op-Amp symbol helper ─────────────────────────────────────────────────── */
// Triangle pointing right: left-edge from (lx,ty) to (lx,by), tip at (tx, my)
function OpAmp({ lx, ty, by, tx, label = 'U1', Vcc = 15 }) {
  const my = (ty + by) / 2
  const ph = (by - ty) * 0.25   // pin height offset from mid
  return (
    <g>
      <polygon points={`${lx},${ty} ${lx},${by} ${tx},${my}`}
        fill="none" stroke="#f59e0b" strokeWidth="1.8"/>
      {/* + and - labels inside */}
      <text x={lx + 7} y={my - ph + 4} fill="#f59e0b" fontSize="9" fontFamily="sans-serif">+</text>
      <text x={lx + 7} y={my + ph + 4} fill="#f59e0b" fontSize="9" fontFamily="sans-serif">−</text>
      {/* Vcc rails */}
      <line x1={(lx+tx)/2} y1={ty} x2={(lx+tx)/2} y2={ty-14} stroke="#f59e0b" strokeWidth="1" strokeDasharray="2,2"/>
      <text x={(lx+tx)/2} y={ty-17} textAnchor="middle" fill="#f59e0b" fontSize="8" fontFamily="sans-serif">+{Vcc}V</text>
      <line x1={(lx+tx)/2} y1={by} x2={(lx+tx)/2} y2={by+14} stroke="#f59e0b" strokeWidth="1" strokeDasharray="2,2"/>
      <text x={(lx+tx)/2} y={by+24} textAnchor="middle" fill="#f59e0b" fontSize="8" fontFamily="sans-serif">−{Vcc}V</text>
      {/* IC label */}
      <text x={(lx+tx)/2} y={my+2} textAnchor="middle" fill="#92400e" fontSize="8" fontFamily="sans-serif">{label}</text>
    </g>
  )
}

/* ─── Precision Half-Wave (Super Diode) ──────────────────────────────────── */
// Non-inverting super diode:
//  Vin → (+) pin
//  Op-amp out → D1 → Vout node
//  Vout → feedback → (−) pin
//  Vout → RL → GND
function PrecisionHalfWaveSVG({ Vd, Vcc, showCap, C }) {
  // Op-amp: left edge x=185, top y=65, bottom y=140, tip x=255
  return (
    <svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      {/* AC source */}
      <circle cx="48" cy="102" r="28" fill="none" stroke="#06b6d4" strokeWidth="2"/>
      <text x="48" y="108" textAnchor="middle" fill="#06b6d4" fontSize="18" fontFamily="serif">~</text>
      <text x="48" y="148" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="sans-serif">AC Source</text>

      {/* Vin wire to (+) input  */}
      <line x1="76" y1="90" x2="140" y2="90" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="140" y1="90" x2="185" y2="90" stroke="#94a3b8" strokeWidth="1.5"/>
      <text x="108" y="83" fill="#64748b" fontSize="9" fontFamily="sans-serif">Vin</text>

      {/* Op-Amp */}
      <OpAmp lx={185} ty={65} by={140} tx={255} label="U1" Vcc={Vcc}/>

      {/* Op-Amp output → D1 */}
      <line x1="255" y1="102" x2="278" y2="102" stroke="#94a3b8" strokeWidth="1.5"/>
      {/* Diode D1 */}
      <polygon points="278,91 278,113 305,102" fill="#06b6d4" fillOpacity="0.7" stroke="#06b6d4" strokeWidth="1.2"/>
      <line x1="305" y1="90" x2="305" y2="114" stroke="#06b6d4" strokeWidth="2.5"/>
      <text x="291" y="126" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="sans-serif">D1 ({Vd}V)</text>

      {/* D1 cathode → Vout node */}
      <line x1="305" y1="102" x2="380" y2="102" stroke="#94a3b8" strokeWidth="1.5"/>
      <text x="345" y="94" textAnchor="middle" fill="#22c55e" fontSize="10" fontFamily="sans-serif">+Vout</text>

      {/* RL */}
      <rect x="380" y="87" width="50" height="30" rx="4" fill="none" stroke="#f59e0b" strokeWidth="1.8"/>
      <text x="405" y="106" textAnchor="middle" fill="#f59e0b" fontSize="11" fontFamily="sans-serif">RL</text>

      {/* Capacitor C (optional) */}
      {showCap && (
        <g>
          <line x1="448" y1="87" x2="448" y2="96" stroke="#c084fc" strokeWidth="1.8"/>
          <line x1="434" y1="96" x2="462" y2="96" stroke="#c084fc" strokeWidth="2.5"/>
          <line x1="434" y1="102" x2="462" y2="102" stroke="#c084fc" strokeWidth="2.5"/>
          <line x1="448" y1="102" x2="448" y2="117" stroke="#c084fc" strokeWidth="1.8"/>
          <text x="470" y="101" fill="#c084fc" fontSize="9" fontFamily="sans-serif">{C}µF</text>
          <line x1="430" y1="102" x2="434" y2="102" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="430" y1="102" x2="430" y2="165" stroke="#94a3b8" strokeWidth="1.5"/>
        </g>
      )}

      {/* Ground return */}
      <line x1="430" y1="117" x2="430" y2="165" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="20" y1="165" x2="430" y2="165" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="20" y1="114" x2="20" y2="165" stroke="#94a3b8" strokeWidth="1.5"/>

      {/* Feedback wire: Vout → (−) input of op-amp */}
      <line x1="340" y1="102" x2="340" y2="148" stroke="#22c55e" strokeWidth="1.2" strokeDasharray="3,2"/>
      <line x1="165" y1="148" x2="340" y2="148" stroke="#22c55e" strokeWidth="1.2" strokeDasharray="3,2"/>
      <line x1="165" y1="117" x2="165" y2="148" stroke="#22c55e" strokeWidth="1.2" strokeDasharray="3,2"/>
      <line x1="165" y1="117" x2="185" y2="117" stroke="#22c55e" strokeWidth="1.2" strokeDasharray="3,2"/>
      <text x="252" y="161" textAnchor="middle" fill="#22c55e" fontSize="8" fontFamily="sans-serif">feedback</text>

      {/* Key note */}
      <text x="250" y="196" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="sans-serif">
        Op-amp drives output +Vd higher → load sees Vout = Vin (no drop)
      </text>
    </svg>
  )
}

/* ─── Precision Full-Wave (Absolute Value, 2 op-amps) ───────────────────── */
function PrecisionFullWaveSVG({ Vd, Vcc, showCap, C }) {
  return (
    <svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      {/* AC source */}
      <circle cx="45" cy="115" r="28" fill="none" stroke="#06b6d4" strokeWidth="2"/>
      <text x="45" y="121" textAnchor="middle" fill="#06b6d4" fontSize="18" fontFamily="serif">~</text>

      {/* ─ Stage 1: Inverting precision half-wave ─ */}
      {/* R1: Vin → (-) of U1 */}
      <line x1="73" y1="100" x2="100" y2="100" stroke="#94a3b8" strokeWidth="1.5"/>
      <rect x="100" y="92" width="30" height="16" rx="3" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>
      <text x="115" y="104" textAnchor="middle" fill="#60a5fa" fontSize="8" fontFamily="sans-serif">R</text>
      <line x1="130" y1="100" x2="155" y2="100" stroke="#94a3b8" strokeWidth="1.5"/>
      {/* (+) of U1 → GND */}
      <line x1="155" y1="83" x2="145" y2="83" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="145" y1="83" x2="145" y2="175" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3,2"/>
      {/* U1 op-amp */}
      <OpAmp lx={155} ty={65} by={130} tx={215} label="U1" Vcc={Vcc}/>
      {/* U1 output → D1 */}
      <line x1="215" y1="97" x2="235" y2="97" stroke="#94a3b8" strokeWidth="1.5"/>
      <polygon points="235,87 235,107 258,97" fill="#06b6d4" fillOpacity="0.7" stroke="#06b6d4" strokeWidth="1"/>
      <line x1="258" y1="87" x2="258" y2="107" stroke="#06b6d4" strokeWidth="2"/>
      <text x="246" y="118" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="sans-serif">D1</text>
      {/* D1 cathode → Rf back to (−) */}
      <line x1="258" y1="97" x2="280" y2="97" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="280" y1="97" x2="280" y2="60" stroke="#94a3b8" strokeWidth="1.5"/>
      <rect x="255" y="52" width="30" height="16" rx="3" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>
      <text x="270" y="64" textAnchor="middle" fill="#60a5fa" fontSize="8" fontFamily="sans-serif">Rf</text>
      <line x1="255" y1="60" x2="155" y2="60" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="155" y1="60" x2="155" y2="100" stroke="#94a3b8" strokeWidth="1.5"/>
      {/* Stage 1 output label */}
      <text x="280" y="92" fill="#60a5fa" fontSize="8" fontFamily="sans-serif">V1</text>

      {/* ─ Stage 2: Summing amplifier ─ */}
      {/* R2: Vin → (+) of U2 summing input */}
      <line x1="73" y1="145" x2="100" y2="145" stroke="#94a3b8" strokeWidth="1.5"/>
      <rect x="100" y="137" width="30" height="16" rx="3" fill="none" stroke="#4ade80" strokeWidth="1.5"/>
      <text x="115" y="149" textAnchor="middle" fill="#4ade80" fontSize="8" fontFamily="sans-serif">R</text>
      <line x1="130" y1="145" x2="360" y2="145" stroke="#94a3b8" strokeWidth="1.5"/>
      {/* V1 → R3 → U2 (+) */}
      <line x1="280" y1="97" x2="320" y2="97" stroke="#94a3b8" strokeWidth="1.5"/>
      <rect x="320" y="89" width="30" height="16" rx="3" fill="none" stroke="#4ade80" strokeWidth="1.5"/>
      <text x="335" y="101" textAnchor="middle" fill="#4ade80" fontSize="8" fontFamily="sans-serif">R</text>
      <line x1="350" y1="97" x2="360" y2="97" stroke="#94a3b8" strokeWidth="1.5"/>
      {/* U2 op-amp */}
      <OpAmp lx={360} ty={80} by={160} tx={430} label="U2" Vcc={Vcc}/>
      {/* U2 (−) → Rf2 feedback */}
      <line x1="360" y1="145" x2="340" y2="145" stroke="#4ade80" strokeWidth="1.2" strokeDasharray="3,2"/>
      {/* U2 output → Vout */}
      <line x1="430" y1="120" x2="480" y2="120" stroke="#94a3b8" strokeWidth="1.5"/>
      <text x="460" y="113" fill="#22c55e" fontSize="10" fontFamily="sans-serif">+Vout</text>
      {/* RL */}
      <rect x="480" y="105" width="45" height="30" rx="4" fill="none" stroke="#f59e0b" strokeWidth="1.8"/>
      <text x="502" y="124" textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="sans-serif">RL</text>
      {/* Return */}
      <line x1="525" y1="120" x2="540" y2="120" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="540" y1="120" x2="540" y2="190" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="20" y1="190" x2="540" y2="190" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="20" y1="130" x2="20" y2="190" stroke="#94a3b8" strokeWidth="1.5"/>

      <text x="280" y="215" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="sans-serif">
        Stage 1: precision half-wave  |  Stage 2: summing amplifier → |Vin|
      </text>
    </svg>
  )
}

/* ─── Standard Half Wave (diode only) ─────────────────────────────────────── */
function HalfWaveSVG({ Vd, showCap, C }) {
  return (
    <svg viewBox="0 0 460 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      <circle cx="55" cy="90" r="30" fill="none" stroke="#06b6d4" strokeWidth="2"/>
      <text x="55" y="96" textAnchor="middle" fill="#06b6d4" fontSize="20" fontFamily="serif">~</text>
      <line x1="85" y1="90" x2="155" y2="90" stroke="#94a3b8" strokeWidth="1.5"/>
      <polygon points="155,75 155,105 190,90" fill="#06b6d4" fillOpacity="0.7" stroke="#06b6d4" strokeWidth="1.2"/>
      <line x1="190" y1="74" x2="190" y2="106" stroke="#06b6d4" strokeWidth="2.5"/>
      <text x="172" y="122" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="sans-serif">D1 ({Vd}V)</text>
      <line x1="190" y1="90" x2="270" y2="90" stroke="#94a3b8" strokeWidth="1.5"/>
      <text x="225" y="82" textAnchor="middle" fill="#22c55e" fontSize="10" fontFamily="sans-serif">+Vout</text>
      <rect x="270" y="74" width="55" height="32" rx="5" fill="none" stroke="#f59e0b" strokeWidth="1.8"/>
      <text x="297" y="94" textAnchor="middle" fill="#f59e0b" fontSize="11" fontFamily="sans-serif">RL</text>
      {showCap && (
        <g>
          <line x1="355" y1="74" x2="355" y2="83" stroke="#c084fc" strokeWidth="1.8"/>
          <line x1="340" y1="83" x2="370" y2="83" stroke="#c084fc" strokeWidth="2.5"/>
          <line x1="340" y1="89" x2="370" y2="89" stroke="#c084fc" strokeWidth="2.5"/>
          <line x1="355" y1="89" x2="355" y2="106" stroke="#c084fc" strokeWidth="1.8"/>
          <text x="380" y="89" fill="#c084fc" fontSize="10" fontFamily="sans-serif">{C}µF</text>
          <line x1="325" y1="90" x2="340" y2="90" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="325" y1="90" x2="325" y2="130" stroke="#94a3b8" strokeWidth="1.5"/>
        </g>
      )}
      <line x1="325" y1="106" x2="325" y2="130" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="25" y1="130" x2="325" y2="130" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="25" y1="90" x2="25" y2="130" stroke="#94a3b8" strokeWidth="1.5"/>
    </svg>
  )
}

/* ─── Full Wave Center-Tapped ───────────────────────────────────────────────── */
function FullWaveSVG({ Vd, showCap, C }) {
  return (
    <svg viewBox="0 0 500 210" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      <rect x="20" y="50" width="50" height="110" rx="5" fill="none" stroke="#8b5cf6" strokeWidth="2"/>
      <text x="45" y="100" textAnchor="middle" fill="#8b5cf6" fontSize="10" fontFamily="sans-serif">CT</text>
      <text x="45" y="115" textAnchor="middle" fill="#8b5cf6" fontSize="10" fontFamily="sans-serif">Xfmr</text>
      <line x1="70" y1="75" x2="110" y2="75" stroke="#94a3b8" strokeWidth="1.5"/>
      <polygon points="110,63 110,87 145,75" fill="#06b6d4" fillOpacity="0.7" stroke="#06b6d4" strokeWidth="1"/>
      <line x1="145" y1="62" x2="145" y2="88" stroke="#06b6d4" strokeWidth="2"/>
      <text x="127" y="58" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="sans-serif">D1</text>
      <line x1="145" y1="75" x2="210" y2="75" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="210" y1="75" x2="210" y2="105" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="70" y1="135" x2="110" y2="135" stroke="#94a3b8" strokeWidth="1.5"/>
      <polygon points="145,123 145,147 110,135" fill="#06b6d4" fillOpacity="0.7" stroke="#06b6d4" strokeWidth="1"/>
      <line x1="110" y1="122" x2="110" y2="148" stroke="#06b6d4" strokeWidth="2"/>
      <text x="127" y="157" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="sans-serif">D2</text>
      <line x1="145" y1="135" x2="210" y2="135" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="210" y1="135" x2="210" y2="105" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="70" y1="105" x2="240" y2="105" stroke="#475569" strokeWidth="1" strokeDasharray="4,3"/>
      <text x="140" y="100" textAnchor="middle" fill="#475569" fontSize="9" fontFamily="sans-serif">center tap</text>
      <line x1="210" y1="105" x2="290" y2="105" stroke="#94a3b8" strokeWidth="1.5"/>
      <text x="255" y="98" textAnchor="middle" fill="#22c55e" fontSize="10" fontFamily="sans-serif">+Vout</text>
      <rect x="290" y="88" width="55" height="34" rx="5" fill="none" stroke="#f59e0b" strokeWidth="1.8"/>
      <text x="317" y="109" textAnchor="middle" fill="#f59e0b" fontSize="11" fontFamily="sans-serif">RL</text>
      {showCap && (
        <g>
          <line x1="370" y1="88" x2="370" y2="97" stroke="#c084fc" strokeWidth="1.8"/>
          <line x1="355" y1="97" x2="385" y2="97" stroke="#c084fc" strokeWidth="2.5"/>
          <line x1="355" y1="103" x2="385" y2="103" stroke="#c084fc" strokeWidth="2.5"/>
          <line x1="370" y1="103" x2="370" y2="122" stroke="#c084fc" strokeWidth="1.8"/>
          <text x="395" y="104" fill="#c084fc" fontSize="10" fontFamily="sans-serif">{C}µF</text>
        </g>
      )}
      <line x1="345" y1="122" x2="345" y2="165" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="45" y1="165" x2="345" y2="165" stroke="#94a3b8" strokeWidth="1.5"/>
    </svg>
  )
}

/* ─── Bridge Rectifier ──────────────────────────────────────────────────────── */
function BridgeSVG({ Vd, showCap, C }) {
  return (
    <svg viewBox="0 0 520 230" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      <circle cx="48" cy="120" r="28" fill="none" stroke="#06b6d4" strokeWidth="2"/>
      <text x="48" y="126" textAnchor="middle" fill="#06b6d4" fontSize="18" fontFamily="serif">~</text>
      <line x1="76" y1="110" x2="130" y2="120" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="20" y1="120" x2="20" y2="190" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="20" y1="190" x2="245" y2="190" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="245" y1="190" x2="360" y2="120" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="130" y1="120" x2="180" y2="82" stroke="#94a3b8" strokeWidth="1.5"/>
      <polygon points="180,72 180,92 205,82" fill="#06b6d4" fillOpacity="0.7" stroke="#06b6d4" strokeWidth="1"/>
      <line x1="205" y1="71" x2="205" y2="93" stroke="#06b6d4" strokeWidth="2"/>
      <line x1="205" y1="82" x2="245" y2="50" stroke="#94a3b8" strokeWidth="1.5"/>
      <text x="175" y="62" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="sans-serif">D1</text>
      <line x1="360" y1="120" x2="315" y2="82" stroke="#94a3b8" strokeWidth="1.5"/>
      <polygon points="315,72 315,92 290,82" fill="#06b6d4" fillOpacity="0.7" stroke="#06b6d4" strokeWidth="1"/>
      <line x1="290" y1="71" x2="290" y2="93" stroke="#06b6d4" strokeWidth="2"/>
      <line x1="290" y1="82" x2="245" y2="50" stroke="#94a3b8" strokeWidth="1.5"/>
      <text x="315" y="62" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="sans-serif">D3</text>
      <line x1="245" y1="190" x2="200" y2="158" stroke="#94a3b8" strokeWidth="1.5"/>
      <polygon points="175,148 175,168 200,158" fill="#06b6d4" fillOpacity="0.7" stroke="#06b6d4" strokeWidth="1"/>
      <line x1="175" y1="147" x2="175" y2="169" stroke="#06b6d4" strokeWidth="2"/>
      <line x1="175" y1="158" x2="130" y2="120" stroke="#94a3b8" strokeWidth="1.5"/>
      <text x="165" y="182" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="sans-serif">D4</text>
      <line x1="245" y1="190" x2="290" y2="158" stroke="#94a3b8" strokeWidth="1.5"/>
      <polygon points="315,148 315,168 290,158" fill="#06b6d4" fillOpacity="0.7" stroke="#06b6d4" strokeWidth="1"/>
      <line x1="315" y1="147" x2="315" y2="169" stroke="#06b6d4" strokeWidth="2"/>
      <line x1="315" y1="158" x2="360" y2="120" stroke="#94a3b8" strokeWidth="1.5"/>
      <text x="325" y="182" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="sans-serif">D2</text>
      <line x1="245" y1="50" x2="420" y2="50" stroke="#94a3b8" strokeWidth="1.5"/>
      <text x="335" y="43" textAnchor="middle" fill="#22c55e" fontSize="10" fontFamily="sans-serif">+Vout</text>
      <rect x="420" y="86" width="50" height="68" rx="5" fill="none" stroke="#f59e0b" strokeWidth="1.8"/>
      <text x="445" y="124" textAnchor="middle" fill="#f59e0b" fontSize="11" fontFamily="sans-serif">RL</text>
      <line x1="420" y1="50" x2="420" y2="86" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="420" y1="154" x2="420" y2="190" stroke="#94a3b8" strokeWidth="1.5"/>
      {showCap && (
        <g>
          <line x1="475" y1="86" x2="475" y2="98" stroke="#c084fc" strokeWidth="1.8"/>
          <line x1="460" y1="98" x2="490" y2="98" stroke="#c084fc" strokeWidth="2.5"/>
          <line x1="460" y1="105" x2="490" y2="105" stroke="#c084fc" strokeWidth="2.5"/>
          <line x1="475" y1="105" x2="475" y2="120" stroke="#c084fc" strokeWidth="1.8"/>
          <text x="500" y="104" fill="#c084fc" fontSize="10" fontFamily="sans-serif">{C}µF</text>
        </g>
      )}
      <line x1="420" y1="190" x2="245" y2="190" stroke="#94a3b8" strokeWidth="1.5"/>
      <text x="245" y="22" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="sans-serif">
        2 diodes conduct per half-cycle (2×{Vd}V drop)
      </text>
    </svg>
  )
}

/* ─── Public component ────────────────────────────────────────────────────── */
const DIAGRAMS = {
  half:               HalfWaveSVG,
  full:               FullWaveSVG,
  bridge:             BridgeSVG,
  'precision-half':   PrecisionHalfWaveSVG,
  'precision-full':   PrecisionFullWaveSVG,
}

export default function CircuitDiagram({ type, Vd = 0.7, Vcc = 15, C = 1000, filterEnabled = false }) {
  const Diagram = DIAGRAMS[type]
  if (!Diagram) return null

  const isPrecision = type.startsWith('precision')

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5">
      <h3 className="text-slate-300 text-sm font-medium mb-3 flex items-center gap-2">
        Circuit Diagram
        {isPrecision && (
          <span className="text-xs bg-amber-500/15 text-amber-400 border border-amber-500/30 rounded-full px-2 py-0.5">
            Op-Amp
          </span>
        )}
        {filterEnabled && (
          <span className="text-xs bg-purple-500/15 text-purple-400 border border-purple-500/30 rounded-full px-2 py-0.5">
            + C Filter
          </span>
        )}
      </h3>
      <Diagram Vd={Vd} Vcc={Vcc} showCap={filterEnabled} C={C} />
    </div>
  )
}
