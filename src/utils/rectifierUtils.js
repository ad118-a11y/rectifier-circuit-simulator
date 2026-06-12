/**
 * Rectifier simulation utilities
 * Each function receives an AC signal array and returns data enriched with vout.
 */

// ─── Standard Diode Rectifiers ───────────────────────────────────────────────

/**
 * Half-wave rectifier — one diode, positive half only.
 * vout = vin − Vd  if  vin > Vd,  else  0
 */
export const halfWaveRectify = (signal, Vd) =>
  signal.map(({ t, vin }) => ({
    t,
    vin,
    vout: vin > Vd ? +(vin - Vd).toFixed(4) : 0,
  }))

/**
 * Full-wave center-tapped rectifier — two diodes.
 * vout = |vin| − Vd,  clipped to 0
 */
export const fullWaveRectify = (signal, Vd) =>
  signal.map(({ t, vin }) => ({
    t,
    vin,
    vout: Math.max(0, +(Math.abs(vin) - Vd).toFixed(4)),
  }))

/**
 * Bridge rectifier — four diodes, two drops per path.
 * vout = |vin| − 2·Vd,  clipped to 0
 */
export const bridgeRectify = (signal, Vd) =>
  signal.map(({ t, vin }) => ({
    t,
    vin,
    vout: Math.max(0, +(Math.abs(vin) - 2 * Vd).toFixed(4)),
  }))

// ─── Op-Amp Precision Rectifiers ─────────────────────────────────────────────

/**
 * Precision half-wave rectifier (Op-Amp + diode in feedback loop).
 *
 * How it works: the op-amp senses the diode drop and drives its output
 * (Vd) higher to compensate, so the LOAD sees vout = vin when vin > 0.
 * No voltage drop. Output is limited by the op-amp supply rail ±Vcc.
 *
 * vout    = vin  if  vin > 0   (no Vd loss — op-amp compensates)
 * vout    = 0    if  vin ≤ 0
 * vopamp  = vin + Vd  when conducting  (op-amp internal output, for analysis)
 */
export const precisionHalfWaveRectify = (signal, Vcc, Vd = 0.7) =>
  signal.map(({ t, vin }) => ({
    t,
    vin,
    vout:   vin > 0 ? +Math.min(vin, Vcc).toFixed(4)         : 0,
    vopamp: vin > 0 ? +Math.min(vin + Vd, Vcc).toFixed(4)    : +(-Vcc).toFixed(4),
  }))

/**
 * Precision full-wave rectifier (Absolute-Value Op-Amp circuit, 2 op-amps).
 * vout = |vin|, limited by Vcc.
 * No diode drop in the output — both half cycles appear without loss.
 */
export const precisionFullWaveRectify = (signal, Vcc) =>
  signal.map(({ t, vin }) => ({
    t,
    vin,
    vout: +Math.min(Math.abs(vin), Vcc).toFixed(4),
  }))
