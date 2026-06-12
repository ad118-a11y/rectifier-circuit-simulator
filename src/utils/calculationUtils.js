/**
 * Electronics formulas for rectifier circuits
 * Covers both standard diode rectifiers and op-amp precision rectifiers.
 */

/** Format a number to N decimal places; returns '—' for invalid values */
export const fmt = (val, decimals = 3) => {
  if (val === undefined || val === null || isNaN(val)) return '—'
  return parseFloat(val.toFixed(decimals)).toString()
}

// ─── Standard Diode Rectifiers ───────────────────────────────────────────────

/**
 * Half-Wave Rectifier (diode)
 * Vdc = Vpeak / π  |  Vrms = Vpeak / 2  |  γ = 1.21  |  η = 40.6%  |  PIV = Vm
 */
export const calcHalfWave = (Vm, Vd, RL) => {
  const Vpeak = Math.max(0, Vm - Vd)
  const Vdc   = Vpeak / Math.PI
  const Vrms  = Vpeak / 2
  const rippleFactor = 1.21
  const efficiency   = 40.6
  const PIV  = Vm
  const Idc  = RL > 0 ? Vdc / RL : 0
  const Irms = RL > 0 ? Vrms / RL : 0
  const Pdc  = Vdc * Idc
  const Pac  = Vrms * Irms
  const formFactor = Vdc > 0 ? Vrms / Vdc : 0
  return { Vpeak, Vdc, Vrms, rippleFactor, efficiency, PIV, Idc, Irms, Pdc, Pac, formFactor }
}

/**
 * Full-Wave Center-Tapped Rectifier (2 diodes)
 * Vdc = 2·Vpeak/π  |  Vrms = Vpeak/√2  |  γ = 0.482  |  η = 81.2%  |  PIV = 2Vm
 */
export const calcFullWave = (Vm, Vd, RL) => {
  const Vpeak = Math.max(0, Vm - Vd)
  const Vdc   = (2 * Vpeak) / Math.PI
  const Vrms  = Vpeak / Math.SQRT2
  const rippleFactor = 0.482
  const efficiency   = 81.2
  const PIV  = 2 * Vm
  const Idc  = RL > 0 ? Vdc / RL : 0
  const Irms = RL > 0 ? Vrms / RL : 0
  const Pdc  = Vdc * Idc
  const Pac  = Vrms * Irms
  const formFactor = Vdc > 0 ? Vrms / Vdc : 0
  return { Vpeak, Vdc, Vrms, rippleFactor, efficiency, PIV, Idc, Irms, Pdc, Pac, formFactor }
}

/**
 * Bridge Rectifier (4 diodes)
 * Vpeak = Vm−2Vd  |  Vdc = 2Vpeak/π  |  Vrms = Vpeak/√2  |  PIV = Vm
 */
export const calcBridge = (Vm, Vd, RL) => {
  const Vpeak = Math.max(0, Vm - 2 * Vd)
  const Vdc   = (2 * Vpeak) / Math.PI
  const Vrms  = Vpeak / Math.SQRT2
  const rippleFactor = 0.482
  const efficiency   = 81.2
  const PIV  = Vm
  const Idc  = RL > 0 ? Vdc / RL : 0
  const Irms = RL > 0 ? Vrms / RL : 0
  const Pdc  = Vdc * Idc
  const Pac  = Vrms * Irms
  const formFactor = Vdc > 0 ? Vrms / Vdc : 0
  return { Vpeak, Vdc, Vrms, rippleFactor, efficiency, PIV, Idc, Irms, Pdc, Pac, formFactor }
}

// ─── Op-Amp Precision Rectifiers ─────────────────────────────────────────────

/**
 * Precision Half-Wave Rectifier (Op-Amp + diode in feedback)
 * ─────────────────────────────────────────────────────────────────────────────
 * Op-amp drives output (Vd) higher to compensate the diode drop.
 * Load sees: Vout = Vin when Vin > 0  →  Vpeak = Vm (no loss).
 *
 * Vdc   = Vm / π          (better than diode: (Vm−Vd)/π)
 * Vrms  = Vm / 2
 * γ     = 1.21
 * η     = 40.6 %          (same fundamental topology limitation)
 * PIV   = 2·Vm            (feedback diode sees up to 2Vm in reverse)
 */
export const calcPrecisionHalfWave = (Vm, RL) => {
  const Vpeak = Vm                          // no diode drop
  const Vdc   = Vm / Math.PI
  const Vrms  = Vm / 2
  const rippleFactor = 1.21
  const efficiency   = 40.6
  const PIV  = 2 * Vm                       // diode in feedback
  const Idc  = RL > 0 ? Vdc / RL : 0
  const Irms = RL > 0 ? Vrms / RL : 0
  const Pdc  = Vdc * Idc
  const Pac  = Vrms * Irms
  const formFactor = Vdc > 0 ? Vrms / Vdc : 0
  return { Vpeak, Vdc, Vrms, rippleFactor, efficiency, PIV, Idc, Irms, Pdc, Pac, formFactor }
}

/**
 * Precision Full-Wave Rectifier / Absolute-Value Circuit (2 op-amps)
 * ─────────────────────────────────────────────────────────────────────────────
 * Both half cycles appear without any diode voltage loss.
 *
 * Vdc   = 2·Vm / π        (better than diode: 2(Vm−Vd)/π)
 * Vrms  = Vm / √2
 * γ     = 0.482
 * η     = 81.2 %
 * PIV   = Vm              (per feedback diode)
 */
export const calcPrecisionFullWave = (Vm, RL) => {
  const Vpeak = Vm
  const Vdc   = (2 * Vm) / Math.PI
  const Vrms  = Vm / Math.SQRT2
  const rippleFactor = 0.482
  const efficiency   = 81.2
  const PIV  = Vm
  const Idc  = RL > 0 ? Vdc / RL : 0
  const Irms = RL > 0 ? Vrms / RL : 0
  const Pdc  = Vdc * Idc
  const Pac  = Vrms * Irms
  const formFactor = Vdc > 0 ? Vrms / Vdc : 0
  return { Vpeak, Vdc, Vrms, rippleFactor, efficiency, PIV, Idc, Irms, Pdc, Pac, formFactor }
}
