'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

export function WaitlistForm() {
  const [status, setStatus] = useState<'idle' | 'sending'>('idle')
  const [message, setMessage] = useState('')
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('sending')
    setMessage('')
    const email = String(new FormData(event.currentTarget).get('email') ?? '')
    try {
      const response = await fetch('/api/waitlist', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email }) })
      const payload = await response.json().catch(() => null)
      setMessage(response.ok ? 'You are on the waitlist.' : payload?.error?.message ?? 'Something went wrong. Your email was not saved.')
    } catch {
      setMessage('Could not reach the server. Your email was not saved.')
    }
    setStatus('idle')
  }
  return <form className="waitlist-form" onSubmit={submit}>
    <label htmlFor="waitlist-email">Email address</label>
    <div className="waitlist-row">
      <input id="waitlist-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
      <button className="market-primary-button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Join the waitlist'} <ArrowRight size={15} /></button>
    </div>
    <p className="waitlist-status" role="status">{message}</p>
  </form>
}
