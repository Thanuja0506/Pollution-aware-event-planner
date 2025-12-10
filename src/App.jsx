import React, { useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from './firebase/config'
import Login from './components/Login'
import EventForm from './components/EventForm'
import EventList from './components/EventList'

export default function App(){
  const [user, setUser] = useState(null)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => {
      setUser(u)
    })
    return () => unsub()
  },[])
  return (
    <div className="app">
      <header className="header">
        <h1>Pollution‑Aware Event Planner</h1>
        {user ? (
          <div className="user-row">
            <img src={user.photoURL} alt={user.displayName} className="avatar"/>
            <span>{user.displayName}</span>
            <button className="btn" onClick={()=>signOut(auth)}>Sign out</button>
          </div>
        ) : null}
      </header>
      <main className="main">
        {user ? (
          <>
            <EventForm user={user}/>
            <EventList user={user}/>
          </>
        ) : (
          <Login />
        )}
      </main>
      <footer className="footer">
        <small>University Mini Project — Pollution‑Aware Event Planner</small>
      </footer>
    </div>
  )
}
