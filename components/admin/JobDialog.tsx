'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { api, CATEGORIES, digits, type Job, type JobStatus, type Priority } from './data'

export type Draft = Partial<Job> & { fromCall?: string }
const PRIORITIES: [Priority, string][] = [['low', 'Low'], ['medium', 'Normal'], ['high', 'High'], ['urgent', 'Urgent']]

const STATUSES: [JobStatus, string][] = [['pending', 'New'], ['in_progress', 'In progress'], ['completed', 'Done'], ['cancelled', 'Cancelled']]

export default function JobDialog({ draft, onClose, onSaved, onDeleted }: { draft: Draft; onClose: () => void; onSaved: (job: Job, draft: Draft) => void; onDeleted: (job: Draft) => void }) {
	const ref = useRef<HTMLDialogElement>(null)
	const [priority, setPriority] = useState<Priority>(draft.priority || 'medium')
	const [status, setStatus] = useState<JobStatus>(!draft.status || draft.status === 'open' ? 'pending' : draft.status)
	const [error, setError] = useState('')
	const [busy, setBusy] = useState(false)
	const [asking, setAsking] = useState(false)
	useEffect(() => { ref.current?.showModal() }, [])

	async function submit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault()
		const f = new FormData(e.currentTarget), get = (k: string) => String(f.get(k) || '').trim()
		if (!get('customer_name')) return setError('Enter the customer’s name.')
		if (!/^[6-9]\d{9}$/.test(digits(get('phone_number')))) return setError('Enter a 10-digit mobile number.')
		if (!get('problem_description')) return setError('Say what needs doing.')
		setError('')
		setBusy(true)
		const values = {
			customer_name: get('customer_name'), phone_number: digits(get('phone_number')), location: get('location') || null, category: get('category'),
			problem_description: get('problem_description'), description: get('description') || null, due_date: get('due_date') || null, priority, status,
		}
		try {
			const { data } = draft.id ? await api<{ data: Job }>(`/api/tasks/${draft.id}`, 'PUT', values) : await api<{ data: Job }>('/api/tasks', 'POST', values)
			onSaved({ ...(draft as Job), ...values, ...data }, draft)
		} catch { setError('That didn’t save. Check your connection and try again.'); setBusy(false) }
	}
	async function remove() {
		setBusy(true)
		try { await api(`/api/tasks/${draft.id}`, 'DELETE'); onDeleted(draft) } catch { setError('That didn’t delete. Try again.'); setBusy(false); setAsking(false) }
	}
	return (
		<dialog ref={ref} className="sheet" aria-labelledby="job-title" onClose={onClose} onClick={(e) => { if (e.target === ref.current) ref.current.close() }}>
			<form className="form" onSubmit={submit} noValidate>
				<header><h2 className="h" id="job-title" style={{ fontSize: 34 }}>{draft.id ? 'Edit job' : 'New job'}</h2><button type="button" className="btn btn-quiet" onClick={() => ref.current?.close()}>Close</button></header>
				{draft.id && <fieldset className="field plain"><legend>Where is it at?</legend><div className="seg">{STATUSES.map(([k, t]) => <button key={k} type="button" aria-pressed={status === k} onClick={() => setStatus(k)}>{t}</button>)}</div></fieldset>}
				<div className="two">
					<label className="field">Customer<input name="customer_name" defaultValue={draft.customer_name} autoComplete="off" /></label>
					<label className="field">Phone<input name="phone_number" type="tel" inputMode="tel" defaultValue={draft.phone_number ? digits(draft.phone_number) : ''} autoComplete="off" /></label>
					<label className="field">Town or address<input name="location" defaultValue={draft.location || ''} autoComplete="off" /></label>
					<label className="field">Type of job<select name="category" defaultValue={draft.category || 'ac_repair'}>{draft.category && !CATEGORIES[draft.category] && <option value={draft.category}>{draft.category}</option>}{Object.entries(CATEGORIES).map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>
				</div>
				<label className="field">What needs doing?<textarea name="problem_description" rows={3} defaultValue={draft.problem_description} /></label>
				<div className="two">
					<label className="field">Visit date (optional)<input name="due_date" type="date" defaultValue={draft.due_date?.slice(0, 10) || ''} /></label>
					<fieldset className="field plain"><legend>Priority</legend><div className="seg">{PRIORITIES.map(([k, t]) => <button key={k} type="button" aria-pressed={priority === k} onClick={() => setPriority(k)}>{t}</button>)}</div></fieldset>
				</div>
				<label className="field">Notes (optional)<textarea name="description" rows={2} defaultValue={draft.description || ''} placeholder="Brand, model, parts needed" /></label>
				{error && <p className="error" role="alert">{error}</p>}
				{asking ? (
					<footer role="alert"><strong>Delete this job for good?</strong><span className="actions"><button type="button" className="btn btn-red" disabled={busy} onClick={remove}>Delete job</button><button type="button" className="btn btn-quiet" onClick={() => setAsking(false)}>Keep it</button></span></footer>
				) : (
					<footer><button className="btn btn-yellow btn-big" disabled={busy}>{busy ? 'Saving' : draft.id ? 'Save changes' : 'Add job'}</button>{draft.id && <button type="button" className="btn btn-quiet red" onClick={() => setAsking(true)}>Delete</button>}</footer>
				)}
			</form>
		</dialog>
	)
}
