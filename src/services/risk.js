/**
 * Risk scoring logic based on PM2.5 and PM10 values.
 * Thresholds are simple, reasonable values (can be tuned):
 *
 * PM2.5 (μg/m³): Good <=12, Moderate 12-35, Unhealthy >35
 * PM10  (μg/m³): Good <=54, Moderate 54-150, Unhealthy >150
 *
 * Scoring:
 * - If both measurements are Good -> GOOD
 * - If any measurement is Unhealthy -> AVOID
 * - Otherwise -> CAUTION
 */

export function calculateRisk(pm25, pm10){
  // treat null as unknown; if unknown prefer caution
  const isGood = (val, threshold)=> val !== null && val <= threshold
  const isUnhealthy = (val, threshold)=> val !== null && val > threshold

  const pm25Good = isGood(pm25, 12)
  const pm10Good = isGood(pm10, 54)
  const pm25Un = isUnhealthy(pm25, 35)
  const pm10Un = isUnhealthy(pm10, 150)

  if(pm25Un || pm10Un) return 'AVOID'
  if(pm25Good && pm10Good) return 'GOOD'
  // if both null (no data) return CAUTION but caller may choose to treat as error
  return 'CAUTION'
}
