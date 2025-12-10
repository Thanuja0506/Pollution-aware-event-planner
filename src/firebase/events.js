import { collection, addDoc, getDocs, query, where, orderBy } from 'firebase/firestore'
import { db } from './config'

const EVENTS_COL = 'events'

export async function saveEvent(eventPayload){
  if(!eventPayload || !eventPayload.userId) throw new Error('Invalid event payload or missing user id')
  const col = collection(db, EVENTS_COL)
  const doc = await addDoc(col, eventPayload)
  return { id: doc.id, ...eventPayload }
}

export async function getSavedEvents(userId){
  if(!userId) throw new Error('Missing user id')
  const col = collection(db, EVENTS_COL)
  const q = query(col, where('userId','==',userId), orderBy('savedAt','desc'))
  const snap = await getDocs(q)
  const out = []
  snap.forEach(d=>{
    out.push({ id: d.id, ...d.data() })
  })
  return out
}
