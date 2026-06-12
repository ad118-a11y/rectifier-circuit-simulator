# Rectifier Circuit Simulator
# https://rectifier-circuit-simulator.vercel.app/#/about

**Precision Op-Amp Rectifier Simulation Tool — Half Wave, Full Wave & Bridge**

A fully client-side React + Vite web application for simulating and analyzing **precision op-amp rectifier circuits** side-by-side with standard diode rectifiers. Demonstrates how the op-amp feedback loop eliminates the diode forward voltage drop (Vd ≈ 0.7V) for perfect AC-to-DC conversion — critical for low-voltage signals and instrumentation applications.

---

## What Makes This a Precision Op-Amp Simulator

In a standard diode rectifier, the output peak is reduced by the diode's forward voltage drop:

```
Standard:   Vout_peak = Vm − Vd      (e.g., 12V − 0.7V = 11.3V)
Precision:  Vout_peak = Vm           (e.g., 12V − 0V  = 12.0V  ← op-amp compensates)
```

The op-amp detects the voltage error and drives its output `Vd` higher than needed, exactly compensating the diode drop via the feedback loop. The load always sees `Vout = Vin` during conduction — regardless of Vd.

---

## Features

- **Precision Half-Wave Rectifier** — op-amp + diode super diode topology, zero Vd loss, side-by-side comparison with standard diode
- **Precision Full-Wave Rectifier** — absolute-value circuit (2 op-amps), `Vout = |Vin|` for perfect full-wave output
- **Bridge Rectifier** — 4-diode bridge with precision op-amp reference overlay for comparison
- **Filter Analysis** — capacitor filter effect on all rectifier types including precision; multi-C sweep
- **Comparison View** — standard diode vs precision op-amp waveforms and metric table; switchable tabs
- **Real-time sliders** — adjust Vm, f, Vd, RL, C, ±Vcc; instant waveform updates
- **Op-amp supply (±Vcc)** — adjustable from ±5V to ±24V; models op-amp output rail saturation
- **Capacitor filter toggle** — filter ON/OFF with visual ripple reduction
- **SVG circuit diagrams** — schematic for each topology including precision op-amp circuits
- **Export** — download parameters + calculations as JSON, or waveform data as CSV
- **Responsive design** — works on desktop and mobile

---

## Tech Stack

| Tool | Role |
|------|------|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Tailwind CSS 3 | Utility-first styling |
| Recharts 2 | Waveform visualization |
| React Router 6 | Client-side routing (HashRouter) |
| JavaScript ES2023 | Simulation & calculation logic |

---

## System Flow

```
AC Input Signal  →  Op-Amp Rectifier  →  Filter Circuit  →  DC Output
(Vm·sin(2πft))      (Precision / Bridge)  (Capacitor C)    (Vdc analysis)
```

---

## Key Formulas

### Precision Op-Amp Rectifiers (No Vd Loss)

| Quantity | Precision Half-Wave | Precision Full-Wave |
|----------|--------------------|--------------------|
| Output | Vout = Vin (Vin > 0), else 0 | Vout = \|Vin\| |
| Peak Output | Vpeak = **Vm** (no loss) | Vpeak = **Vm** (no loss) |
| Average DC | Vdc = **Vm / π** | Vdc = **2·Vm / π** |
| RMS Output | Vrms = Vm / 2 | Vrms = Vm / √2 |
| Ripple Factor | γ = 1.21 | γ = 0.482 |
| Efficiency | η = 40.6% | η = 81.2% |
| PIV (feedback D) | PIV = **2·Vm** | PIV = Vm |
| Op-amp output | Vopamp = Vin + Vd (compensates drop) | — |

### Standard Diode Rectifiers

| Quantity | Half Wave | Full Wave (CT) | Bridge |
|----------|-----------|----------------|--------|
| Peak Output | Vpeak = Vm − Vd | Vpeak = Vm − Vd | Vpeak = Vm − 2·Vd |
| Average DC | Vdc = Vpeak / π | Vdc = 2·Vpeak / π | Vdc = 2·Vpeak / π |
| RMS Output | Vrms = Vpeak / 2 | Vrms = Vpeak / √2 | Vrms = Vpeak / √2 |
| Ripple Factor | γ = 1.21 | γ = 0.482 | γ = 0.482 |
| Efficiency | η = 40.6% | η = 81.2% | η = 81.2% |
| PIV | Vm | 2·Vm | Vm |

### Filter

| Topology | Ripple Formula |
|----------|---------------|
| Half-Wave (any) | Vr ≈ Iload / (f · C) |
| Full-Wave / Bridge (any) | Vr ≈ Iload / (2f · C) |
| Time constant | τ = RL × C |

---

## Input Parameters

| Parameter | Default | Range | Description |
|-----------|---------|-------|-------------|
| Peak Voltage (Vm) | 12 V | 1 – 100 V | Peak amplitude of AC source |
| Frequency (f) | 50 Hz | 1 – 1000 Hz | AC supply frequency |
| Diode Drop (Vd) | 0.7 V | 0 – 2 V | Forward voltage drop per diode |
| Op-Amp Supply (±Vcc) | ±15 V | ±5 – ±24 V | Op-amp rail voltage (limits output) |
| Load Resistance (RL) | 1000 Ω | 10 – 10000 Ω | Load resistor value |
| Filter Capacitance (C) | 1000 µF | 1 – 10000 µF | Capacitor filter value |
| Simulation Duration | 0.1 s | 0.02 – 1 s | Time window for waveform |
| Sample Points | 1000 | 500 – 5000 | Waveform resolution |

---

## Project Structure

```
rectifier-circuit-simulator/
├── package.json
├── vite.config.js          # base: './' for GitHub Pages
├── tailwind.config.js
├── postcss.config.js
├── index.html
├── README.md
├── .gitignore
└── src/
    ├── App.jsx               # HashRouter + routes
    ├── main.jsx
    ├── index.css             # Tailwind + slider styles
    ├── components/
    │   ├── Header.jsx
    │   ├── SidebarControls.jsx   # showVcc prop for op-amp pages
    │   ├── WaveformChart.jsx
    │   ├── ResultCard.jsx
    │   ├── CircuitDiagram.jsx    # precision-half, precision-full SVGs
    │   ├── ParameterTable.jsx
    │   ├── ComparisonTable.jsx
    │   ├── QualityBadge.jsx      # precision, opamp, no-vd-loss badges
    │   └── SystemFlow.jsx
    ├── pages/
    │   ├── Dashboard.jsx
    │   ├── HalfWaveRectifier.jsx   # Precision HW op-amp page
    │   ├── FullWaveRectifier.jsx   # Precision FW absolute-value page
    │   ├── BridgeRectifier.jsx     # Bridge with precision op-amp ref
    │   ├── FilterAnalysis.jsx      # All 5 rectifier types with filter
    │   ├── Comparison.jsx          # Standard vs precision tab comparison
    │   └── About.jsx
    ├── utils/
    │   ├── signalUtils.js
    │   ├── rectifierUtils.js       # precision HW + FW functions
    │   ├── filterUtils.js
    │   ├── calculationUtils.js     # calcPrecisionHalfWave, calcPrecisionFullWave
    │   └── exportUtils.js
    └── data/
        └── projectInfo.js
```

---

## Installation

```bash
# Clone the repository
git clone https://github.com/your-username/rectifier-circuit-simulator.git
cd rectifier-circuit-simulator

# Install dependencies
npm install
```

---

## Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Build for Production

```bash
npm run build
```

Output goes to `dist/`. The `base: './'` setting in `vite.config.js` ensures compatibility with GitHub Pages and any static hosting.

---

## Deploy to GitHub Pages

```bash
npm run build
# Deploy the dist/ folder to your gh-pages branch
```

Or use [Vite's GitHub Pages guide](https://vitejs.dev/guide/static-deploy.html#github-pages). Since the app uses `HashRouter`, all routes work correctly on static hosting without server-side redirects.

---

## Op-Amp Precision Rectifier — How It Works

### Precision Half-Wave (Super Diode)

```
          D1
Vin ──(+)─┤├──────── Vout
          |     |
         U1    RL
          |     |
          └─────┘ (feedback, −)
              |
             GND
```

1. **Vin > 0:** Op-amp drives output to `Vin + Vd`. D1 conducts. Feedback closes at `Vout = Vin`. Load sees zero drop.
2. **Vin < 0:** Op-amp saturates at `−Vcc`. D1 reverse biases. `Vout = 0` via RL. The op-amp output compensates the drop in the forward direction so the load sees a clean half-wave.

### Precision Full-Wave (Absolute Value)

Two-stage design:
- **Stage 1:** Inverting precision half-wave rectifier — outputs `−Vin` for `Vin > 0`, 0 otherwise.
- **Stage 2:** Summing amplifier combines `Vin` and Stage 1 output → `|Vin|`.

Result: `Vout(t) = |Vin(t)|` — true absolute value with no diode voltage loss.

---

## Future Scope

1. Op-amp slew-rate and bandwidth effects on high-frequency precision rectification
2. LM741 / LM324 / TL071 op-amp model selection
3. Zener voltage regulator integration
4. Transformer turns ratio configurator
5. Diode I-V characteristic curve viewer
6. Oscilloscope-style dual-trace display
7. Downloadable PDF simulation report
8. FFT and ripple frequency spectrum analysis
9. SPICE netlist export

---

## License

MIT — free to use, modify, and distribute.
