export const projectInfo = {
  title:    'Rectifier Circuit Simulator',
  fullTitle: 'Precision Op-Amp Rectifier Simulation Tool — Half Wave, Full Wave & Bridge',
  version:  '2.0.0',

  objective:
    'Simulate and analyze precision op-amp rectifier circuits alongside standard diode rectifiers. ' +
    'Demonstrates how the op-amp feedback loop eliminates the diode forward voltage drop (Vd ≈ 0.7V) ' +
    'for perfect rectification — essential for low-voltage signals and instrumentation. ' +
    'Includes Half-Wave, Full-Wave, and Bridge topologies with real-time waveform visualization, ' +
    'adjustable circuit parameters, and detailed DC output, ripple, efficiency, and PIV analysis.',

  technologies: [
    { name: 'React 18',          role: 'UI component framework' },
    { name: 'Vite 5',            role: 'Build tool & dev server' },
    { name: 'Tailwind CSS 3',    role: 'Utility-first styling' },
    { name: 'Recharts 2',        role: 'Real-time waveform visualization' },
    { name: 'React Router 6',    role: 'Client-side routing (HashRouter)' },
    { name: 'JavaScript ES2023', role: 'Simulation & calculation logic' },
  ],

  concepts: [
    // Op-Amp Precision Circuits
    'Precision Half-Wave Rectifier (Super Diode)',
    'Precision Full-Wave Rectifier (Absolute-Value Circuit)',
    'Op-Amp Feedback Loop for Vd Compensation',
    'Op-Amp Output Rail Saturation (±Vcc)',
    'Inverting & Non-Inverting Op-Amp Configurations',
    'Summing Amplifier (Stage 2 of FW precision rectifier)',
    // Standard Rectifiers
    'Standard Diode Half-Wave Rectifier',
    'Standard Diode Full-Wave Rectifier (Center-Tapped)',
    'Bridge Rectifier (4-Diode)',
    'Diode Conduction & Forward Voltage Drop (Vd)',
    // Common Concepts
    'Peak Inverse Voltage (PIV)',
    'Ripple Factor (γ)',
    'Rectification Efficiency (η)',
    'Average DC Output Voltage (Vdc)',
    'RMS Output Voltage (Vrms)',
    'Load Current & DC Power',
    'Capacitor Filter (RC discharge model)',
    'Ripple Voltage & Ripple Percentage',
    'Time Constant τ = RL·C',
    'AC to DC Conversion',
  ],

  formulas: [
    // AC Input
    { label: 'AC Input Signal',           expr: 'vin(t) = Vm × sin(2πft)' },
    // Precision Op-Amp
    { label: 'Precision HW — Output',     expr: 'vout = Vm (vin > 0), else 0  [no Vd loss]' },
    { label: 'Precision FW — Output',     expr: 'vout = |vin|  [absolute value]' },
    { label: 'Op-Amp compensation',       expr: 'vopamp = vin + Vd  (drives diode to compensate drop)' },
    { label: 'Precision HW PIV (D1)',     expr: 'PIV = 2Vm  (feedback diode reverse bias)' },
    // Standard HW
    { label: 'HW Average DC',             expr: 'Vdc = Vm/π   (diode: Vdc = (Vm−Vd)/π)' },
    { label: 'HW RMS',                    expr: 'Vrms = Vm/2' },
    { label: 'HW Ripple Factor',          expr: 'γ = 1.21' },
    { label: 'HW Efficiency',             expr: 'η = 40.6%' },
    { label: 'HW PIV',                    expr: 'PIV = Vm' },
    // Standard FW / Bridge
    { label: 'FW / Bridge Average DC',    expr: 'Vdc = 2Vm/π  (diode: 2(Vm−Vd)/π)' },
    { label: 'FW / Bridge RMS',           expr: 'Vrms = Vm/√2' },
    { label: 'FW / Bridge Ripple Factor', expr: 'γ = 0.482' },
    { label: 'FW / Bridge Efficiency',    expr: 'η = 81.2%' },
    { label: 'CT Full-Wave PIV',          expr: 'PIV = 2Vm' },
    { label: 'Bridge PIV',                expr: 'PIV = Vm  (per diode)' },
    // Filter
    { label: 'Filter Ripple (HW)',        expr: 'Vr ≈ Iload / (f·C)' },
    { label: 'Filter Ripple (FW/BR)',     expr: 'Vr ≈ Iload / (2f·C)' },
    { label: 'Time Constant',             expr: 'τ = RL × C' },
  ],

  futureScope: [
    'Op-amp slew-rate and bandwidth effects on precision rectifier',
    'LM741 / LM324 / TL071 op-amp model selection',
    'Zener voltage regulator integration',
    'Transformer turns ratio configurator',
    'Diode I-V characteristic curve viewer',
    'Oscilloscope-style dual-trace display',
    'Downloadable PDF simulation report',
    'FFT and ripple frequency spectrum analysis',
    'SPICE netlist export',
  ],
}
