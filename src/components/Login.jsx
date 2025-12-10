import React from 'react'
import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../firebase/config'

export default function Login(){
  async function handleGoogle(){
    try{
      await signInWithPopup(auth, googleProvider)
    }catch(err){
      console.error('Login error', err)
      alert('Failed to sign in: ' + err.message)
    }
  }
  return (
    <div className="card" style={{gridColumn:'1/-1'}}>
      <h2>Sign in with Google</h2>
      <p className="small-muted">You must sign in to save and retrieve your pollution-aware events.</p>
      <button className="btn-primary" onClick={handleGoogle}>Sign in with Google</button>
    </div>
  )
}
