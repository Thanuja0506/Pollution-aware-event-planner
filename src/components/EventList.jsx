import React, { useEffect, useState } from 'react'
import { getSavedEvents } from '../firebase/events'

export default function EventList({ user }){
  const [events, setEvents] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    let cancelled = false
    async function load(){
      setLoading(true)
      try{
        const docs = await getSavedEvents(user.uid)
        if(!cancelled) setEvents(docs)
      }catch(err){
        setError(err.message)
      }finally{
        if(!cancelled) setLoading(false)
      }
    }
    load()
    return ()=>{ cancelled=true }
  },[user])

  return (
    <aside className="side">
      <div className="card">
        <h4>Your Saved Events</h4>
        {loading && <div className="small-muted">Loading...</div>}
        {error && <div className="error">{error}</div>}
        {!loading && events && events.length===0 && <div className="empty">No saved events found.</div>}
        <div className="events-list">
          {events && events.map(ev=>(
            <div key={ev.id} className="event-card">
              <div><strong>{ev.city}, {ev.country}</strong></div>
              <div className="small-muted">Event date: {ev.date} • Type: {ev.eventType}</div>
              <div>PM2.5: {ev.pm25 !== null ? ev.pm25 + ' μg/m³' : 'N/A'} • PM10: {ev.pm10 !== null ? ev.pm10 + ' μg/m³' : 'N/A'}</div>
              <div>Risk: <span className={ev.risk === 'GOOD' ? 'status-good' : ev.risk === 'CAUTION' ? 'status-caution' : 'status-avoid'}>{ev.risk}</span></div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
