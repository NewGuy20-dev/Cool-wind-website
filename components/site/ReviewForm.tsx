'use client'

import { useState, type FormEvent } from 'react'
import { BUSINESS } from '@/lib/site'
import { Btn } from './ui'

const SERVICES: [string, string][] = [['AC Repair', 'AC repair'], ['Refrigerator Service', 'Fridge repair'], ['Installation', 'Installation'], ['Spare Parts', 'Spare parts'], ['Electronics', 'Something else']]

export default function ReviewForm() {
	const [rating, setRating] = useState(0)
	const [state, setState] = useState<'form' | 'sending' | 'sent' | 'failed'>('form')
	const [error, setError] = useState('')

	async function submit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault()
		const f = new FormData(e.currentTarget), get = (k: string) => String(f.get(k) || '').trim()
		if (!rating) return setError('Choose a star rating first.')
		if (get('review').length < 10) return setError('Write at least 10 characters about the work.')
		if (!get('name')) return setError('Enter your name.')
		setError('')
		setState('sending')
		try {
			const res = await fetch('/api/testimonials', {
				method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(15000),
				body: JSON.stringify({ customer_name: get('name'), location: get('town') || undefined, review_text: get('review'), rating, service_type: get('service') }),
			})
			setState(res.ok ? 'sent' : 'failed')
		} catch { setState('failed') }
	}

	if (state === 'sent') return (
		<div className="card" role="status">
			<h2 className="h" style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}>Thank you</h2>
			<p className="muted" style={{ margin: '14px 0 26px' }}>Your review is with us. It will show on the site once we’ve checked it.</p>
			<Btn href="/testimonials" kind="navy">Back to reviews</Btn>
		</div>
	)
	return (
		<form className="card form" noValidate onSubmit={submit}>
			<fieldset style={{ margin: 0, padding: 0, border: 0 }}>
				<legend style={{ padding: '0 0 10px', fontWeight: 600 }}>Your rating</legend>
				<div className="rate">{[1, 2, 3, 4, 5].map((n) => (
					<button key={n} type="button" aria-label={`${n} ${n === 1 ? 'star' : 'stars'}`} aria-pressed={rating === n} onClick={() => { setRating(n); setError('') }}>
						<svg width="36" height="36" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l3 6.3 6.9.9-5 4.8 1.2 6.9L12 17.8l-6.1 3.3 1.2-6.9-5-4.8 6.9-.9z" fill={n <= rating ? '#E9E75C' : '#fff'} stroke="#0A2A3B" strokeWidth="1.3" /></svg>
					</button>
				))}</div>
			</fieldset>
			<label className="field">Your review<textarea name="review" rows={4} maxLength={2000} /></label>
			<label className="field">Your name<input name="name" autoComplete="name" /></label>
			<label className="field">Your town (optional)<input name="town" autoComplete="address-level2" /></label>
			<label className="field">What did we do?<select name="service">{SERVICES.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>
			{error && <p className="error" role="alert">{error}</p>}
			{state === 'failed' ? (
				<div role="alert"><p className="error" style={{ marginBottom: 14 }}>We couldn’t save that just now. You can leave it on Google instead.</p><div className="actions"><Btn href={BUSINESS.googleListing} big>Review us on Google</Btn><button className="btn btn-line btn-big">Try again</button></div></div>
			) : <button className="btn btn-yellow btn-big" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send review'}</button>}
		</form>
	)
}
