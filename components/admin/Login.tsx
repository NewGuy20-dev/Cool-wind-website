/* eslint-disable @next/next/no-img-element */
'use client'

import { useState, type FormEvent } from 'react'
import { Logo } from '@/components/site/ui'

const MESSAGES: Record<string, string> = {
	WRONG_PASSWORD: 'That password isn’t right. Try again.',
	TOO_MANY: 'Too many tries. Wait 10 minutes, then try again.',
	NOT_SET_UP: 'No password is set up yet. Add ADMIN_PASSWORD in Vercel, then redeploy.',
}

export default function Login({ onDone }: { onDone: () => void }) {
	const [show, setShow] = useState(false)
	const [busy, setBusy] = useState(false)
	const [error, setError] = useState('')
	async function submit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault()
		const password = String(new FormData(e.currentTarget).get('password') || '')
		if (!password) return setError('Enter the password.')
		setBusy(true)
		setError('')
		try {
			const res = await fetch('/api/admin/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) })
			if (res.ok) return onDone()
			const data = await res.json().catch(() => ({}))
			setError(MESSAGES[data.error] || 'Something went wrong. Try again.')
		} catch { setError('Can’t connect. Check your internet and try again.') }
		setBusy(false)
	}
	return (
		<main className="login dark">
			<img src="/img/room_cool.webp" alt="" />
			<form className="card form" onSubmit={submit} noValidate>
				<div className="brand"><Logo />Cool Wind</div>
				<h1 className="h" style={{ fontSize: 40 }}>Sign in to the dashboard</h1>
				<label className="field">Password
					<span className="pw"><input name="password" type={show ? 'text' : 'password'} autoComplete="current-password" autoFocus aria-invalid={Boolean(error)} aria-describedby={error ? 'pw-error' : undefined} /><button type="button" onClick={() => setShow(!show)} aria-pressed={show}>{show ? 'Hide' : 'Show'}</button></span>
				</label>
				{error && <p className="error" id="pw-error" role="alert">{error}</p>}
				<button className="btn btn-yellow btn-big" disabled={busy}>{busy ? 'Signing in' : 'Sign in'}</button>
			</form>
		</main>
	)
}
