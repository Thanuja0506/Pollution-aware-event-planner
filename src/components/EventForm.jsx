import React, { useState } from 'react'
import { fetchCityByName, fetchAQByCoords } from '../services/api'
import { calculateRisk } from '../services/risk'
import { saveEvent } from '../firebase/events'
import { format } from 'date-fns'

export default function EventForm({ user }){
  const [city, setCity] = useState('')
  const [date, setDate] = useState('')
  const [type, setType] = useState('Outdoor')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  async function handleSubmit(e){
    e.preventDefault()
    setError(null)
    setResult(null)
    if(!city || !date || !type){ setError('Please fill all fields'); return }
    setLoading(true)
    try{
      const cityData = await fetchCityByName(city)
      if(!cityData) throw new Error('City not found')
      const { latitude, longitude, country, population, name } = cityData
      const aq = await fetchAQByCoords(latitude, longitude)
      if(!aq || (aq.pm25===null && aq.pm10===null)) throw new Error('No air quality data available for this location/date')
      const score = calculateRisk(aq.pm25, aq.pm10)
      const payload = {
        city: name,
        country,
        population,
        coords: { latitude, longitude },
        date,
        eventType: type,
        pm25: aq.pm25,
        pm10: aq.pm10,
        risk: score,
        savedAt: new Date().toISOString(),
        userId: user.uid
      }
      setResult(payload)
      await saveEvent(payload)
    }catch(err){
      console.error(err)
      setError(err.message || 'Unknown error')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <h3>Create a Pollution‑Aware Event</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div style={{flex:1}}>
            <label>City</label>
            <input className="input" value={city} onChange={e=>setCity(e.target.value)} placeholder="e.g. Colombo"/>
          </div>
          <div style={{width:160}}>
            <label>Date</label>
            <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)}/>
          </div>
        </div>
        <div className="form-row">
          <div style={{flex:1}}>
            <label>Event Type</label>
            <select className="input" value={type} onChange={e=>setType(e.target.value)}>
              <option>Outdoor</option>
              <option>Indoor</option>
              <option>Mixed</option>
            </select>
          </div>
          <div style={{width:120, display:'flex', alignItems:'flex-end'}}>
            <button className="btn-primary" style={{width:'100%'}} disabled={loading}>
              {loading ? 'Checking...' : 'Check & Save'}
            </button>
          </div>
        </div>
      </form>

      {error && <div className="error" style={{marginTop:8}}>{error}</div>}

      {result && (
        <div className="results">
          <h4>Result</h4>
          <div className="event-card">
            <div><strong>{result.city}, {result.country}</strong> — {format(new Date(result.savedAt), 'PPpp')}</div>
            <div className="small-muted">Event date: {result.date} • Type: {result.eventType}</div>
            <div>PM2.5: {result.pm25 !== null ? result.pm25 + ' μg/m³' : 'N/A'}</div>
            <div>PM10: {result.pm10 !== null ? result.pm10 + ' μg/m³' : 'N/A'}</div>
            <div>
              Risk: {' '}
              <span className={
                result.risk === 'GOOD' ? 'status-good' : result.risk === 'CAUTION' ? 'status-caution' : 'status-avoid'
              }>{result.risk}</span>
            </div>
            <div className="small-muted">Saved to your events.</div>
          </div>
        </div>
      )}
    </div>
  )
}
