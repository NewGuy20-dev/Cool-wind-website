'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export type CallStatus = 'pending' | 'contacted' | 'in_progress' | 'completed' | 'cancelled'
export type Call = { id: string; name: string; phone: string; service: string; service_details: string | null; is_urgent: boolean; preferred_time: string | null; status: CallStatus; created_at: string }
export type JobStatus = 'pending' | 'open' | 'in_progress' | 'completed' | 'cancelled'
export type Priority = 'low' | 'medium' | 'high' | 'urgent'
export type Job = { id: string; task_number?: string; customer_name: string; phone_number: string; location: string | null; problem_description: string; description: string | null; status: JobStatus; priority: Priority; category: string | null; due_date: string | null; created_at: string; archived?: boolean }
export type Review = { id: string; customer_name: string; location?: string | null; service_type?: string | null; rating: number; review_text: string; status: 'pending' | 'approved' | 'rejected'; created_at: string }

export const SERVICES: Record<string, string> = { ac_servicing: 'AC repair or service', refrigerator_servicing: 'Fridge repair', spare_parts: 'Spare parts', sales: 'Buying an appliance', other: 'Something else' }
export const CATEGORIES: Record<string, string> = { ac_repair: 'AC repair', refrigerator_repair: 'Fridge repair', installation: 'Installation', maintenance: 'Maintenance', spare_parts: 'Spare parts', sales: 'Appliance sale', other: 'Something else' }

/** Fetches JSON. Throws "signed-out" on 401 so the dashboard can go back to the login. */
export async function api<T = Record<string, unknown>>(url: string, method = 'GET', body?: unknown): Promise<T> {
	const res = await fetch(url, { method, cache: 'no-store', signal: AbortSignal.timeout(20000), headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined })
	if (res.status === 401) throw new Error('signed-out')
	const data = await res.json().catch(() => ({}))
	if (!res.ok || data.success === false) throw new Error(typeof data.error === 'string' ? data.error : 'failed')
	return data as T
}

export type List<T> = { items: T[]; state: 'loading' | 'ready' | 'failed'; reload: () => Promise<void>; set: (f: (items: T[]) => T[]) => void }
export function useList<T>(url: string | null, pick: (data: any) => T[], onSignedOut: () => void): List<T> {
	const [items, setItems] = useState<T[]>([])
	const [state, setState] = useState<List<T>['state']>('loading')
	const pickRef = useRef(pick)
	const reload = useCallback(async () => {
		if (!url) return
		try {
			setItems(pickRef.current(await api(url)) || [])
			setState('ready')
		} catch (e) {
			if ((e as Error).message === 'signed-out') onSignedOut()
			else setState('failed')
		}
	}, [url, onSignedOut])
	useEffect(() => { reload() }, [reload])
	return { items, state, reload, set: setItems }
}

/* Dates and phone numbers */
const IST = { timeZone: 'Asia/Kolkata' }
export const today = () => new Date().toLocaleDateString('en-CA', IST)
export function visitLabel(due: string) {
	const day = due.slice(0, 10), now = today()
	if (day === now) return 'Visit today'
	const words = new Date(day + 'T12:00:00+05:30').toLocaleDateString('en-IN', { ...IST, weekday: 'short', day: 'numeric', month: 'short' })
	return day < now ? `Visit was ${words}` : `Visit ${words}`
}
export const dateLabel = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { ...IST, day: 'numeric', month: 'short', year: 'numeric' })
export const minutesSince = (iso: string, now: number) => Math.max(0, Math.round((now - new Date(iso).getTime()) / 60000))
export function ago(min: number) {
	if (min < 1) return 'just now'
	if (min < 60) return `${min} min`
	if (min < 60 * 24) { const h = Math.floor(min / 60), m = min % 60; return m && h < 6 ? `${h} h ${m} min` : `${h} h` }
	const d = Math.floor(min / 1440)
	return `${d} ${d === 1 ? 'day' : 'days'}`
}
/** The site promises a reply within 2 hours, so a request warms up as that time runs out. */
export const heat = (min: number) => (min < 60 ? 'cool' : min < 120 ? 'warm' : 'hot')
export const digits = (phone: string) => phone.replace(/\D/g, '').slice(-10)
export const showPhone = (phone: string) => { const d = digits(phone); return d.length === 10 ? `${d.slice(0, 5)}\u00a0${d.slice(5)}` : phone }
export const telLink = (phone: string) => `tel:+91${digits(phone)}`
export const waLink = (phone: string, text: string) => `https://wa.me/91${digits(phone)}?text=${encodeURIComponent(text)}`
