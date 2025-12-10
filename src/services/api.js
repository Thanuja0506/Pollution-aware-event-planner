/**
 * GeoDB Cities & OpenAQ API integration helpers.
 * Uses REACT_APP_GEODB_KEY and REACT_APP_OPENAQ_KEY environment variables (placeholders).
 */

const GEODB_KEY = process.env.REACT_APP_GEODB_KEY || ''
const GEODB_HOST = 'wft-geo-db.p.rapidapi.com'
const OPENAQ_KEY = process.env.REACT_APP_OPENAQ_KEY || ''

export async function fetchCityByName(name){
  // Use GeoDB Cities API (via RapidAPI)
  const url = `https://${GEODB_HOST}/v1/geo/cities?namePrefix=${encodeURIComponent(name)}&limit=1&sort=-population`
  const headers = {
    'X-RapidAPI-Key': GEODB_KEY,
    'X-RapidAPI-Host': GEODB_HOST
  }
  try{
    const res = await fetch(url, { headers })
    if(res.status === 429) throw new Error('GeoDB rate limit reached')
    const data = await res.json()
    if(!data || !data.data || data.data.length === 0) return null
    const c = data.data[0]
    return {
      name: c.city || c.name,
      country: c.country,
      population: c.population || null,
      latitude: c.latitude,
      longitude: c.longitude
    }
  }catch(err){
    console.error('fetchCityByName', err)
    throw err
  }
}

export async function fetchAQByCoords(lat, lon){
  // OpenAQ measurements API - fetch latest PM2.5 and PM10 near coordinates
  // We'll query measurements within 50km radius and take mean of values where available.
  try{
    const radius = 50000  // meters
    const url = `https://api.openaq.org/v2/measurements?coordinates=${lat},${lon}&radius=${radius}&parameter=pm25,pm10&limit=100&order_by=datetime&sort=desc`
    const headers = {}
    if(OPENAQ_KEY) headers['Authorization'] = `Bearer ${OPENAQ_KEY}`
    const res = await fetch(url, { headers })
    if(res.status === 429) throw new Error('OpenAQ rate limit reached')
    const data = await res.json()
    if(!data || !data.results) return { pm25: null, pm10: null }
    // compute latest average per parameter
    let pm25Vals = []
    let pm10Vals = []
    for(const r of data.results){
      if(r.parameter === 'pm25') pm25Vals.push(r.value)
      if(r.parameter === 'pm10') pm10Vals.push(r.value)
    }
    const avg = arr => arr.length ? Number((arr.reduce((a,b)=>a+b,0)/arr.length).toFixed(1)) : null
    return { pm25: avg(pm25Vals), pm10: avg(pm10Vals) }
  }catch(err){
    console.error('fetchAQByCoords', err)
    throw err
  }
}
