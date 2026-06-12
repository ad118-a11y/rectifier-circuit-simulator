/**
 * Capacitor filter simulation utilities
 */

/**
 * Apply RC capacitor filter to rectified signal.
 * Models: charge to peak instantly, discharge exponentially through RL.
 *
 * @param {Array}  rectifiedData  [{t, vin, vout}, ...]
 * @param {number} C              Capacitance in Farads
 * @param {number} RL             Load resistance in Ohms
 * @returns {Array}               [{t, vin, vout, vfilt}, ...]
 */
export const applyCapacitorFilter = (rectifiedData, C, RL) => {
  if (C === 0) return rectifiedData.map((d) => ({ ...d, vfilt: d.vout }))

  const tau = RL * C
  let vcap = 0

  return rectifiedData.map((point, i) => {
    const dt = i > 0 ? point.t - rectifiedData[i - 1].t : 0

    if (point.vout >= vcap) {
      vcap = point.vout          // charge to rectified peak
    } else {
      vcap *= Math.exp(-dt / tau) // discharge through RL
    }

    return { ...point, vfilt: +Math.max(0, vcap).toFixed(4) }
  })
}

/**
 * Theoretical ripple voltage estimate.
 * Half-wave:  Vr ≈ Iload / (f·C)
 * Full/Bridge: Vr ≈ Iload / (2f·C)
 */
export const calcRippleVoltage = (Vdc, RL, f, C, type) => {
  if (C === 0 || RL === 0) return Vdc
  const Iload = Vdc / RL
  return Iload / ((type === 'half' ? 1 : 2) * f * C)
}

/**
 * Ripple percentage relative to Vdc
 */
export const calcRipplePercent = (Vripple, Vdc) =>
  Vdc > 0 ? (Vripple / Vdc) * 100 : 0
