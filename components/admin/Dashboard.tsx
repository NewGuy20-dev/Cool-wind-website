'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { BriefcaseBusiness, House, MessageCircle, Phone, PhoneIncoming, Plus, RefreshCw, Star } from 'lucide-react'
import { Logo, Stars } from '@/components/site/ui'
import { EXAMPLE_REVIEWERS } from '@/lib/site'
import JobDialog, { type Draft } from './JobDialog'
import Login from './Login'
import { ago, api, CATEGORIES, dateLabel, heat, minutesSince, SERVICES, showPhone, telLink, today, useList, visitLabel, waLink, type Call, type CallStatus, type Job, type JobStatus, type List, type Review } from './data'

type View = 'today' | 'calls' | 'jobs' | 'reviews'
const VIEWS: [View, string, typeof House][] = [['today', 'Today', House], ['calls', 'Call-backs', PhoneIncoming], ['jobs', 'Jobs', BriefcaseBusiness], ['reviews', 'Reviews', Star]]
type Toast = { text: string; undo?: () => void; bad?: boolean }

export default function Dashboard() {
	const [signedIn, setSignedIn] = useState<boolean | null>(null)
	useEffect(() => { fetch('/api/admin/auth', { cache: 'no-store' }).then((r) => r.json()).then((d) => setSignedIn(Boolean(d.signedIn)), () => setSignedIn(false)) }, [])
	const out = useCallback(() => setSignedIn(false), [])
	if (signedIn === null) return <div className="boot" role="status" aria-label="Loading"><Logo size={64} /></div>
	return signedIn ? <App onSignedOut={out} /> : <Login onDone={() => setSignedIn(true)} />
}

function App({ onSignedOut }: { onSignedOut: () => void }) {
	const [view, setView] = useState<View>('today')
	const [now, setNow] = useState(() => Date.now())
	const [draft, setDraft] = useState<Draft | null>(null)
	const [toast, setToast] = useState<Toast | null>(null)
	const [busy, setBusy] = useState(false)
	const calls = useList<Call>('/api/admin/contact-submissions?limit=100', (d) => d.submissions, onSignedOut)
	const jobs = useList<Job>('/api/tasks?limit=300', (d) => d.data, onSignedOut)
	const reviews = useList<Review>('/api/testimonials?status=all&limit=200', (d) => d.testimonials, onSignedOut)

	useEffect(() => {
		const read = () => { const h = location.hash.slice(1) as View; setView(VIEWS.some(([v]) => v === h) ? h : 'today'); window.scrollTo({ top: 0, behavior: 'instant' }) }
		read()
		window.addEventListener('hashchange', read)
		return () => window.removeEventListener('hashchange', read)
	}, [])

	const reloadAll = useCallback(() => Promise.all([calls.reload(), jobs.reload(), reviews.reload()]).then(() => setNow(Date.now())), [calls.reload, jobs.reload, reviews.reload]) // eslint-disable-line react-hooks/exhaustive-deps
	// Look for new requests every minute, but only while someone is looking at the page.
	useEffect(() => {
		const t = setInterval(() => { setNow(Date.now()); if (!document.hidden) reloadAll() }, 60000)
		const back = () => { if (!document.hidden) reloadAll() }
		document.addEventListener('visibilitychange', back)
		return () => { clearInterval(t); document.removeEventListener('visibilitychange', back) }
	}, [reloadAll])
	useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), toast.undo ? 8000 : 4500); return () => clearTimeout(t) }, [toast])

	/** Changes one row straight away, saves it, and puts it back if saving fails. */
	async function change<T extends { id: string }>(list: List<T>, item: T, patch: Partial<T>, save: (p: Partial<T>) => Promise<unknown>, text: string) {
		const before = Object.fromEntries(Object.keys(patch).map((k) => [k, item[k as keyof T]])) as Partial<T>
		const put = (p: Partial<T>) => list.set((all) => all.map((x) => (x.id === item.id ? { ...x, ...p } : x)))
		put(patch)
		try {
			await save(patch)
			setToast({ text, undo: () => { setToast(null); put(before); save(before).catch(() => { put(patch); setToast({ text: 'Couldn’t undo that.', bad: true }) }) } })
		} catch (e) {
			put(before)
			if ((e as Error).message === 'signed-out') onSignedOut()
			else setToast({ text: 'That didn’t save, so it’s back how it was.', bad: true })
		}
	}
	const setCall = (c: Call, status: CallStatus, text: string) => change(calls, c, { status }, (p) => api('/api/admin/contact-submissions', 'POST', { submissionIds: [c.id], ...p }), text)
	const setJob = (j: Job, status: JobStatus, text: string) => change(jobs, j, { status }, (p) => api(`/api/tasks/${j.id}`, 'PUT', p), text)
	const setReview = (r: Review, status: Review['status'], text: string) => change(reviews, r, { status }, (p) => api(`/api/testimonials/${r.id}`, 'PATCH', p), text)

	const waiting = useMemo(() => calls.items.filter((c) => c.status === 'pending').sort((a, b) => Number(b.is_urgent) - Number(a.is_urgent) || a.created_at.localeCompare(b.created_at)), [calls.items])
	const newReviews = reviews.items.filter((r) => r.status === 'pending')
	const openJobs = jobs.items.filter((j) => j.status !== 'completed' && j.status !== 'cancelled')
	const badge: Record<View, number> = { today: 0, calls: waiting.length, jobs: openJobs.length, reviews: newReviews.length }
	const allFailed = [calls, jobs, reviews].every((l) => l.state === 'failed')

	const jobFromCall = (c: Call) => setDraft({ fromCall: c.id, customer_name: c.name, phone_number: c.phone, problem_description: c.service_details || SERVICES[c.service] || '', category: ({ ac_servicing: 'ac_repair', refrigerator_servicing: 'refrigerator_repair', spare_parts: 'spare_parts', sales: 'sales' } as Record<string, string>)[c.service] || 'other', priority: c.is_urgent ? 'urgent' : 'medium' })
	function saved(job: Job, from: Draft) {
		jobs.set((all) => (all.some((j) => j.id === job.id) ? all.map((j) => (j.id === job.id ? { ...j, ...job } : j)) : [job, ...all]))
		setDraft(null)
		const call = from.fromCall && calls.items.find((c) => c.id === from.fromCall)
		if (call) setCall(call, 'completed', `Job added for ${job.customer_name}. The call-back is done.`)
		else setToast({ text: from.id ? 'Job saved.' : `Job added for ${job.customer_name}.` })
	}
	const card = (c: Call) => <CallCard key={c.id} call={c} now={now} onCalled={() => setCall(c, 'contacted', `Marked ${c.name} as called.`)} onDone={() => setCall(c, 'completed', `${c.name} is done.`)} onDrop={() => setCall(c, 'cancelled', `Closed ${c.name}’s request.`)} onReopen={() => setCall(c, 'pending', `${c.name} is waiting again.`)} onJob={() => jobFromCall(c)} />

	const nav = VIEWS.map(([v, label, Icon]) => <a key={v} href={`#${v}`} aria-current={view === v ? 'page' : undefined}><Icon size={22} strokeWidth={2.2} aria-hidden="true" /><span>{label}</span>{badge[v] > 0 && <b className={v === 'calls' ? 'hotbadge' : ''}>{badge[v]}</b>}</a>)
	const signOut = async () => { await fetch('/api/admin/auth', { method: 'DELETE' }).catch(() => {}); onSignedOut() }
	return (
		<div className="shell">
			<aside className="side dark">
				<a href="#today" className="brand"><Logo blue="#71C0DD" green="#E9E75C" />Cool Wind</a>
				<nav aria-label="Dashboard">{nav}</nav>
				<button type="button" className="btn btn-yellow newjob" onClick={() => setDraft({})} disabled={allFailed}><Plus size={20} aria-hidden="true" />New job</button>
				<div className="end"><a href="/" target="_blank" rel="noopener">See the website</a><button type="button" onClick={signOut}>Sign out</button></div>
			</aside>
			<header className="top"><a href="#today" className="brand"><Logo size={32} />Cool Wind</a><button type="button" className="btn btn-yellow" onClick={() => setDraft({})} disabled={allFailed}><Plus size={18} aria-hidden="true" />New job</button></header>
			<main className="stagearea">
				<button type="button" className="refresh" aria-label="Refresh" disabled={busy} onClick={() => { setBusy(true); reloadAll().finally(() => setBusy(false)) }}><RefreshCw size={20} aria-hidden="true" className={busy ? 'spin' : ''} /></button>
				{allFailed ? <Offline busy={busy} retry={() => { setBusy(true); reloadAll().finally(() => setBusy(false)) }} /> : (
					<>
						{view === 'today' && <Today waiting={waiting} jobs={jobs} openJobs={openJobs} newReviews={newReviews} calls={calls} card={card} edit={setDraft} />}
						{view === 'calls' && <Calls list={calls} waiting={waiting} card={card} />}
						{view === 'jobs' && <Jobs list={jobs} edit={setDraft} setJob={setJob} say={setToast} onSignedOut={onSignedOut} add={() => setDraft({})} />}
						{view === 'reviews' && <Reviews list={reviews} setReview={setReview} say={setToast} />}
					</>
				)}
				<div className="foot-links"><a href="/" target="_blank" rel="noopener">See the website</a><button type="button" onClick={signOut}>Sign out</button></div>
			</main>
			<nav className="tabs" aria-label="Dashboard">{nav}</nav>
			{draft && <JobDialog draft={draft} onClose={() => setDraft(null)} onSaved={saved} onDeleted={(d) => { jobs.set((all) => all.filter((j) => j.id !== d.id)); setDraft(null); setToast({ text: 'Job deleted.' }) }} />}
			<div className="toasts" role="status">{toast && <div className={`toast ${toast.bad ? 'bad' : ''}`}>{toast.text}{toast.undo && <button type="button" onClick={toast.undo}>Undo</button>}</div>}</div>
		</div>
	)
}

/* ---- pieces ---- */
const Empty = ({ title, children }: { title: string; children: ReactNode }) => <div className="empty"><p className="h h-xs">{title}</p><p>{children}</p></div>
const Skeleton = () => <div className="stack" role="status" aria-label="Loading">{[1, 2, 3].map((i) => <div key={i} className="skel" />)}</div>
function Body<T>({ list, children }: { list: List<T>; children: ReactNode }) {
	if (list.state === 'loading') return <Skeleton />
	if (list.state === 'failed' && !list.items.length) return <div className="empty"><p className="h h-xs">This didn’t load</p><p>The database didn’t answer.</p><button type="button" className="btn btn-navy" onClick={list.reload}>Try again</button></div>
	return <>{children}</>
}
function Chips<K extends string>({ options, value, onChange, label, className = '' }: { options: [K, string, number?][]; value: K; onChange: (k: K) => void; label: string; className?: string }) {
	return <div className={`filters ${className}`} role="group" aria-label={label}>{options.map(([k, t, n]) => <button key={k} type="button" className="chip" aria-pressed={k === value} onClick={() => onChange(k)}>{t}{n ? <span>{n}</span> : null}</button>)}</div>
}
function Offline({ retry, busy }: { retry: () => void; busy: boolean }) {
	return (
		<section className="offline">
			<h1 className="h h-l">Can’t reach the database</h1>
			<p>Call-backs, jobs and reviews can’t be shown or saved until it’s back. Until then, the website asks customers to send their request on WhatsApp instead, so check there.</p>
			<p>To fix it, open the project in Supabase. If it says paused, restore it. If the project is gone, it needs a new one.</p>
			<div className="actions"><button type="button" className="btn btn-yellow btn-big" onClick={retry} disabled={busy}>{busy ? 'Trying' : 'Try again'}</button><a className="btn btn-line btn-big" href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer">Open Supabase</a></div>
		</section>
	)
}
function Contact({ phone, name, text }: { phone: string; name: string; text: string }) {
	return <><a className="btn btn-navy" href={telLink(phone)} aria-label={`Call ${name}`}><Phone size={18} aria-hidden="true" />Call</a><a className="btn btn-line" href={waLink(phone, text)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${name}`}><MessageCircle size={18} aria-hidden="true" />WhatsApp</a></>
}

function CallCard({ call: c, now, onCalled, onDone, onDrop, onReopen, onJob }: { call: Call; now: number; onCalled: () => void; onDone: () => void; onDrop: () => void; onReopen: () => void; onJob: () => void }) {
	const min = minutesSince(c.created_at, now), open = c.status === 'pending', called = c.status === 'contacted' || c.status === 'in_progress'
	return (
		<article className="item">
			<div className="what">
				<div className="line"><h3 className="h h-xs">{c.name}</h3>{open ? <span className={`temp-pill ${heat(min)}`}>Waiting {ago(min)}</span> : <span className="pill">{called ? 'Called' : c.status === 'completed' ? 'Done' : 'Closed'}</span>}{c.is_urgent && <span className="pill urgent">Urgent</span>}</div>
				<p className="sub">{SERVICES[c.service] || c.service}, {showPhone(c.phone)}{c.preferred_time ? `, prefers ${c.preferred_time}` : ''}{!open && `, ${dateLabel(c.created_at)}`}</p>
				{c.service_details && <p className="note">{c.service_details}</p>}
			</div>
			<div className="do">
				<Contact phone={c.phone} name={c.name} text={`Hi ${c.name}, this is Cool Wind. You asked us to call you back about: ${SERVICES[c.service] || 'your appliance'}. When is a good time?`} />
				{open && <button type="button" className="btn btn-quiet" onClick={onCalled}>Mark as called</button>}
				{(open || called) && <button type="button" className="btn btn-quiet" onClick={onJob}>Make a job</button>}
				{called && <button type="button" className="btn btn-quiet" onClick={onDone}>Done</button>}
				{(open || called) && <button type="button" className="btn btn-quiet" onClick={onDrop}>Close</button>}
				{!open && !called && <button type="button" className="btn btn-quiet" onClick={onReopen}>Reopen</button>}
			</div>
		</article>
	)
}

function Today({ waiting, jobs, openJobs, newReviews, calls, card, edit }: { waiting: Call[]; jobs: List<Job>; openJobs: Job[]; newReviews: Review[]; calls: List<Call>; card: (c: Call) => ReactNode; edit: (d: Draft) => void }) {
	const day = today(), n = waiting.length
	const visits = openJobs.filter((j) => j.due_date && j.due_date.slice(0, 10) <= day).sort((a, b) => a.due_date!.localeCompare(b.due_date!))
	const loading = calls.state === 'loading'
	return (
		<>
			<h1 className="h headline">{loading ? 'Checking for requests' : calls.state === 'failed' && !calls.items.length ? 'Call-backs didn’t load' : n === 0 ? 'No one is waiting for a call' : n === 1 ? '1 person is waiting for a call' : `${n} people are waiting for a call`}</h1>
			<ul className="counts">
				<li><a href="#jobs"><b>{openJobs.filter((j) => j.status !== 'in_progress').length}</b>new jobs</a></li>
				<li><a href="#jobs"><b>{openJobs.filter((j) => j.status === 'in_progress').length}</b>in progress</a></li>
				<li><a href="#reviews"><b>{newReviews.length}</b>{newReviews.length === 1 ? 'review' : 'reviews'} to check</a></li>
			</ul>
			<div className="halves">
				<section aria-label="Waiting for a call"><h2 className="h h-xs">Call these first</h2><Body list={calls}>{n ? <div className="stack">{waiting.slice(0, 5).map(card)}{n > 5 && <a className="more" href="#calls">See all {n}</a>}</div> : <Empty title="All caught up">New requests from the website show up here on their own.</Empty>}</Body></section>
				<section aria-label="Visits"><h2 className="h h-xs">Visits due</h2><Body list={jobs}>{visits.length ? <div className="stack">{visits.map((j) => <button key={j.id} type="button" className="visit" onClick={() => edit(j)}><span className={`pill ${j.due_date!.slice(0, 10) < day ? 'urgent' : ''}`}>{visitLabel(j.due_date!)}</span><strong>{j.customer_name}</strong><span>{j.problem_description}</span>{j.location && <span className="muted">{j.location}</span>}</button>)}</div> : <Empty title="No visits due today">Give a job a visit date and it shows here on the day.</Empty>}</Body></section>
			</div>
		</>
	)
}

function Calls({ list, waiting, card }: { list: List<Call>; waiting: Call[]; card: (c: Call) => ReactNode }) {
	const [f, setF] = useState<'waiting' | 'called' | 'closed'>('waiting')
	const called = list.items.filter((c) => c.status === 'contacted' || c.status === 'in_progress'), closed = list.items.filter((c) => c.status === 'completed' || c.status === 'cancelled')
	const shown = { waiting, called, closed }[f]
	return (
		<>
			<h1 className="h headline">Call-backs</h1>
			<Chips label="Show" value={f} onChange={setF} options={[['waiting', 'Waiting', waiting.length], ['called', 'Called', called.length], ['closed', 'Done and closed', closed.length]]} />
			<Body list={list}>{shown.length ? <div className="stack">{shown.map(card)}</div> : f === 'waiting' ? <Empty title="No one is waiting">When someone asks for a call back on the website, they show up here.</Empty> : <Empty title={f === 'called' ? 'No one to follow up' : 'Nothing here yet'}>{f === 'called' ? 'People you’ve called stay here until you make a job or mark them done.' : 'Finished requests move here.'}</Empty>}</Body>
		</>
	)
}

const COLUMNS: [JobStatus, string][] = [['pending', 'New'], ['in_progress', 'In progress'], ['completed', 'Done']]
type JobTab = 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'archived'
const column = (j: Job): JobTab => (j.status === 'open' ? 'pending' : j.status)
const RANK = { urgent: 0, high: 1, medium: 2, low: 3 }

function Jobs({ list, edit, setJob, say, onSignedOut, add }: { list: List<Job>; edit: (d: Draft) => void; setJob: (j: Job, s: JobStatus, text: string) => void; say: (t: Toast) => void; onSignedOut: () => void; add: () => void }) {
	const [tab, setTab] = useState<JobTab>('pending')
	const [q, setQ] = useState('')
	const [over, setOver] = useState<JobStatus | null>(null)
	const archived = useList<Job>(tab === 'archived' ? '/api/admin/tasks?archived=true&limit=100' : null, (d) => d.tasks, onSignedOut)
	const drag = useRef<Job | null>(null)
	const find = (j: Job) => !q || [j.customer_name, j.phone_number, j.location, j.problem_description, j.task_number].join(' ').toLowerCase().includes(q.toLowerCase().trim())
	const of = (t: JobTab) => list.items.filter((j) => column(j) === t && find(j)).sort((a, b) => (t === 'completed' ? 0 : (RANK[a.priority] ?? 2) - (RANK[b.priority] ?? 2)) || b.created_at.localeCompare(a.created_at))
	const board = COLUMNS.some(([s]) => s === tab)

	async function archive(j: Job, on: boolean) {
		const gone = on ? list : archived
		gone.set((all) => all.filter((x) => x.id !== j.id))
		try { await api('/api/admin/tasks', 'PATCH', { taskId: j.id, action: on ? 'archive' : 'unarchive' }); say({ text: on ? 'Job archived.' : 'Job is back on the board.' }); if (!on) list.reload() } catch { gone.set((all) => [j, ...all]); say({ text: 'That didn’t save, so it’s back how it was.', bad: true }) }
	}
	const actions = (j: Job): ReactNode => {
		if (tab === 'archived') return <button type="button" className="btn btn-quiet" onClick={() => archive(j, false)}>Restore</button>
		const s = column(j)
		if (s === 'pending') return <button type="button" className="btn btn-quiet" onClick={() => setJob(j, 'in_progress', `Started ${j.customer_name}’s job.`)}>Start</button>
		if (s === 'in_progress') return <button type="button" className="btn btn-quiet" onClick={() => setJob(j, 'completed', `${j.customer_name}’s job is done.`)}>Finish</button>
		return <>{s === 'cancelled' && <button type="button" className="btn btn-quiet" onClick={() => setJob(j, 'pending', `Reopened ${j.customer_name}’s job.`)}>Reopen</button>}<button type="button" className="btn btn-quiet" onClick={() => archive(j, true)}>Archive</button></>
	}
	const jobCard = (j: Job) => (
		<article key={j.id} className="job" draggable={board} onDragStart={(e) => { drag.current = j; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', j.customer_name) }} onDragEnd={() => { drag.current = null; setOver(null) }}>
			<div className="line">{(j.priority === 'urgent' || j.priority === 'high') && <span className={`pill ${j.priority === 'urgent' ? 'urgent' : 'warm'}`}>{j.priority === 'urgent' ? 'Urgent' : 'High priority'}</span>}{j.due_date && column(j) !== 'completed' && <span className="pill">{visitLabel(j.due_date)}</span>}</div>
			<h3 className="h h-xs">{j.customer_name}</h3>
			<p className="note">{j.problem_description}</p>
			<p className="sub">{[CATEGORIES[j.category || ''], j.location, showPhone(j.phone_number)].filter(Boolean).join(', ')}</p>
			<div className="do"><a className="round" href={telLink(j.phone_number)} aria-label={`Call ${j.customer_name}`}><Phone size={18} aria-hidden="true" /></a><a className="round" href={waLink(j.phone_number, `Hi ${j.customer_name}, this is Cool Wind about your ${(CATEGORIES[j.category || ''] || 'job').toLowerCase().replace(/^ac/, 'AC')}.`)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${j.customer_name}`}><MessageCircle size={18} aria-hidden="true" /></a>{actions(j)}{tab !== 'archived' && <button type="button" className="btn btn-quiet" onClick={() => edit(j)}>Edit</button>}</div>
		</article>
	)
	const cancelled = of('cancelled'), flat = tab === 'archived' ? archived.items.filter(find) : cancelled
	return (
		<>
			<h1 className="h headline">Jobs</h1>
			<div className="tools">
				<Chips className="phone" label="Show" value={tab} onChange={setTab} options={[...COLUMNS.map(([s, t]) => [s as JobTab, t, of(s as JobTab).length] as [JobTab, string, number]), ['cancelled', 'Cancelled', cancelled.length], ['archived', 'Archived']]} />
				<Chips className="desk" label="Show" value={board ? 'pending' : tab} onChange={setTab} options={[['pending', 'Board'], ['cancelled', 'Cancelled', cancelled.length], ['archived', 'Archived']]} />
				<label className="search"><span className="vh">Search jobs</span><input type="search" placeholder="Search name, phone or town" value={q} onChange={(e) => setQ(e.target.value)} /></label>
			</div>
			{board ? (
				<Body list={list}>
					{list.items.length === 0 ? <div className="empty"><p className="h h-xs">No jobs yet</p><p>Add one yourself, or turn a call-back into a job.</p><button type="button" className="btn btn-navy" onClick={add}>New job</button></div> : (
						<div className="board">{COLUMNS.map(([s, title]) => { const items = of(s as JobTab); return (
							<section key={s} className={`col ${tab === s ? 'on' : ''} ${over === s ? 'over' : ''}`} aria-label={title} onDragOver={(e) => { if (drag.current) { e.preventDefault(); setOver(s) } }} onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(null) }} onDrop={(e) => { e.preventDefault(); setOver(null); const j = drag.current; if (j && column(j) !== s) setJob(j, s, `Moved ${j.customer_name} to ${title}.`) }}>
								<h2>{title}<span>{items.length}</span></h2>
								{items.length ? items.map(jobCard) : <p className="none">{q ? 'No matches' : s === 'pending' ? 'No new jobs' : s === 'in_progress' ? 'Nothing in progress' : 'Nothing finished yet'}</p>}
							</section>
						) })}</div>
					)}
				</Body>
			) : <Body list={tab === 'archived' ? archived : list}>{flat.length ? <div className="cards">{flat.map(jobCard)}</div> : <Empty title={tab === 'archived' ? 'Nothing archived' : 'No cancelled jobs'}>{q ? 'Nothing matches your search.' : tab === 'archived' ? 'Archive finished jobs to keep the board short.' : 'Jobs you cancel move here.'}</Empty>}</Body>}
		</>
	)
}

function Reviews({ list, setReview, say }: { list: List<Review>; setReview: (r: Review, s: Review['status'], text: string) => void; say: (t: Toast) => void }) {
	const [f, setF] = useState<Review['status']>('pending')
	const [asking, setAsking] = useState('')
	const count = (s: Review['status']) => list.items.filter((r) => r.status === s).length
	const shown = list.items.filter((r) => r.status === f)
	async function remove(r: Review) {
		setAsking('')
		list.set((all) => all.filter((x) => x.id !== r.id))
		try { await api(`/api/testimonials/${r.id}`, 'DELETE'); say({ text: 'Review deleted.' }) } catch { list.set((all) => [r, ...all]); say({ text: 'That didn’t delete. Try again.', bad: true }) }
	}
	return (
		<>
			<h1 className="h headline">Reviews</h1>
			<Chips label="Show" value={f} onChange={setF} options={[['pending', 'To check', count('pending')], ['approved', 'On the website', count('approved')], ['rejected', 'Not shown', count('rejected')]]} />
			<Body list={list}>{shown.length ? <div className="cards">{shown.map((r) => {
				const example = EXAMPLE_REVIEWERS.includes(r.customer_name.trim())
				return (
					<article key={r.id} className="job review">
						<Stars value={r.rating} />
						<p className="said">{r.review_text}</p>
						<p className="sub"><strong>{r.customer_name}</strong>{[r.location, r.service_type, dateLabel(r.created_at)].filter(Boolean).map((x) => `, ${x}`).join('')}</p>
						{example && <p className="note">This is an example from when the site was set up, not a real customer. The website never shows it.</p>}
						{asking === r.id ? <div className="do" role="alert"><strong>Delete this review for good?</strong><button type="button" className="btn btn-red" onClick={() => remove(r)}>Delete</button><button type="button" className="btn btn-quiet" onClick={() => setAsking('')}>Keep it</button></div> : (
							<div className="do">{f !== 'approved' && !example && <button type="button" className="btn btn-navy" onClick={() => setReview(r, 'approved', `${r.customer_name}’s review is on the website.`)}>Show on website</button>}{f !== 'rejected' && <button type="button" className="btn btn-quiet" onClick={() => setReview(r, 'rejected', `${r.customer_name}’s review is hidden.`)}>{f === 'approved' ? 'Take off website' : 'Don’t show'}</button>}<button type="button" className="btn btn-quiet red" onClick={() => setAsking(r.id)}>Delete</button></div>
						)}
					</article>
				)
			})}</div> : <Empty title={f === 'pending' ? 'No reviews to check' : 'Nothing here yet'}>{f === 'pending' ? 'Reviews sent from the website wait here until you check them.' : 'Google reviews aren’t managed here.'}</Empty>}</Body>
		</>
	)
}
