'use client'

import { useState, type FormEvent } from 'react'
import { analytics } from '@/lib/analytics'
import { BUSINESS, wa } from '@/lib/site'
import { Btn } from './ui'

const NEEDS: [string, string][] = [['ac_servicing', 'AC repair or service'], ['refrigerator_servicing', 'Fridge repair'], ['spare_parts', 'Spare parts'], ['sales', 'New or second-hand appliance'], ['other', 'Something else']]

export default function CallbackForm() {
	const [state, setState] = useState<'form' | 'sending' | 'sent' | 'failed'>('form')
	const [error, setError] = useState<{ field: 'name' | 'phone'; text: string } | null>(null)
	const [backup, setBackup] = useState('')

	async function submit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault()
		const f = new FormData(e.currentTarget), get = (k: string) => String(f.get(k) || '').trim()
		const name = get('name'), phone = get('phone'), service = get('service'), details = get('details'), urgent = f.get('urgent') === 'on'
		if (name.length < 2) return setError({ field: 'name', text: 'Enter your name.' })
		if (phone.replace(/\D/g, '').length < 10) return setError({ field: 'phone', text: 'Enter a 10-digit phone number so we can call you.' })
		setError(null)
		setState('sending')
		analytics.formSubmission(service, urgent)
		const need = NEEDS.find(([k]) => k === service)?.[1] || ''
		setBackup(wa(`Hi Cool Wind, I’m ${name} (${phone}). I need help with: ${need}.${urgent ? ' It’s urgent.' : ''}${details ? ` ${details}` : ''} Please call me back.`))
		try {
			const res = await fetch('/api/contact', {
				method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(15000),
				body: JSON.stringify({ name, phone, service, serviceDetails: details, isUrgent: urgent, consent: true, website: get('website') }),
			})
			setState(res.ok ? 'sent' : 'failed')
		} catch { setState('failed') }
	}

	if (state === 'sent') return (
		<div className="card" role="status">
			<h2 className="h" style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}>Thanks, we’ll call you back</h2>
			<p className="muted" style={{ margin: '14px 0 0' }}>We reply within 2 hours during working hours. Need it sooner? Call {BUSINESS.phoneDisplay}.</p>
		</div>
	)
	return (
		<form className="card form" noValidate onSubmit={submit}>
			<h2 className="h" style={{ fontSize: 'clamp(28px, 2.9vw, 40px)' }}>Ask for a call back</h2>
			<label className="field">Your name<input name="name" autoComplete="name" aria-invalid={error?.field === 'name'} aria-describedby={error ? 'cb-error' : undefined} /></label>
			<label className="field">Phone number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={error?.field === 'phone'} aria-describedby={error ? 'cb-error' : undefined} /></label>
			<label className="field">What do you need?<select name="service">{NEEDS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>
			<label className="field">What’s happening? (optional)<textarea name="details" rows={4} maxLength={2000} /></label>
			<label className="check"><input type="checkbox" name="urgent" />It’s urgent</label>
			<label className="hp" aria-hidden="true">Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
			{error && <p id="cb-error" className="error" role="alert">{error.text}</p>}
			{state === 'failed' ? (
				<div role="alert"><p className="error" style={{ marginBottom: 14 }}>We couldn’t send that just now. Send it on WhatsApp instead. We’ve written the message for you.</p><div className="actions"><Btn href={backup} big>Send on WhatsApp</Btn><button className="btn btn-line btn-big">Try again</button></div></div>
			) : <button className="btn btn-yellow btn-big" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Ask for a call back'}</button>}
			<p className="small muted" style={{ margin: 0 }}>We only use your number to contact you about this request.</p>
		</form>
	)
}
