/**
 * Export utilities — JSON and CSV download helpers
 */

const triggerDownload = (content, mimeType, filename) => {
  const blob = new Blob([content], { type: mimeType })
  const url  = URL.createObjectURL(blob)
  const a    = Object.assign(document.createElement('a'), { href: url, download: filename })
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

/** Download an object as a formatted JSON file */
export const exportJSON = (data, filename = 'simulation_data.json') =>
  triggerDownload(JSON.stringify(data, null, 2), 'application/json', filename)

/** Download an array of objects as a CSV file */
export const exportCSV = (data, filename = 'waveform_data.csv') => {
  if (!data?.length) return
  const headers = Object.keys(data[0]).join(',')
  const rows    = data.map((r) => Object.values(r).join(',')).join('\n')
  triggerDownload([headers, rows].join('\n'), 'text/csv', filename)
}

/**
 * Build a structured export data package
 */
export const buildExportData = (params, calc, type) => ({
  exportedAt: new Date().toISOString(),
  rectifierType: type,
  parameters: {
    Vm_V:              params.Vm,
    frequency_Hz:      params.f,
    diodeVoltageDrop_V: params.Vd,
    loadResistance_Ohm: params.RL,
    filterCapacitance_uF: params.C,
    filterEnabled:     params.filterEnabled,
    duration_s:        params.duration,
    samplePoints:      params.points,
  },
  calculations: {
    Vpeak_V:           +calc.Vpeak.toFixed(4),
    Vdc_V:             +calc.Vdc.toFixed(4),
    Vrms_V:            +calc.Vrms.toFixed(4),
    rippleFactor:      calc.rippleFactor,
    efficiency_pct:    calc.efficiency,
    PIV_V:             +calc.PIV.toFixed(4),
    Idc_mA:            +(calc.Idc * 1000).toFixed(3),
  },
})
