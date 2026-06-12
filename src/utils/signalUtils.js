/**
 * Signal generation utilities for waveform simulation
 */

/**
 * Generate uniformly-spaced time array from 0 → duration
 * @param {number} duration  seconds
 * @param {number} points    number of samples
 * @returns {number[]}
 */
export const generateTimeArray = (duration, points) =>
  Array.from({ length: points }, (_, i) => (i * duration) / (points - 1))

/**
 * Generate AC sinusoidal signal: vin(t) = Vm × sin(2πft)
 * @returns {{ t: number, vin: number }[]}
 */
export const generateACSignal = (Vm, f, timeArray) =>
  timeArray.map((t) => ({
    t: +t.toFixed(6),
    vin: +(Vm * Math.sin(2 * Math.PI * f * t)).toFixed(4),
  }))
