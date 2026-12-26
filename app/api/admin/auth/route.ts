import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE, SESSION_SECONDS, createSession, passwordMatches, sessionValid } from '@/lib/admin-session'

const MAX_TRIES = 8
const WINDOW = 10 * 60 * 1000
const tries = new Map<string, { count: number; since: number }>()

const cookie = (value: string, maxAge: number) => ({ name: ADMIN_COOKIE, value, maxAge, httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' as const, path: '/' })

/** Is this browser signed in? */
export async function GET(request: NextRequest) {
	return NextResponse.json({ signedIn: await sessionValid(request.cookies.get(ADMIN_COOKIE)?.value) }, { headers: { 'Cache-Control': 'no-store' } })
}

export async function POST(request: NextRequest) {
	if (!process.env.ADMIN_PASSWORD) {
		console.error('ADMIN_PASSWORD is not set')
		return NextResponse.json({ error: 'NOT_SET_UP' }, { status: 500 })
	}
	const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
	const now = Date.now()
	const past = tries.get(ip)
	const entry = past && now - past.since < WINDOW ? past : { count: 0, since: now }
	if (entry.count >= MAX_TRIES) return NextResponse.json({ error: 'TOO_MANY' }, { status: 429 })

	const body = await request.json().catch(() => ({}))
	if (typeof body.password !== 'string' || !(await passwordMatches(body.password))) {
		tries.set(ip, { ...entry, count: entry.count + 1 })
		await new Promise((r) => setTimeout(r, 500))
		return NextResponse.json({ error: 'WRONG_PASSWORD' }, { status: 401 })
	}
	tries.delete(ip)
	const res = NextResponse.json({ signedIn: true })
	res.cookies.set(cookie(await createSession(), SESSION_SECONDS))
	return res
}

export async function DELETE() {
	const res = NextResponse.json({ signedIn: false })
	res.cookies.set(cookie('', 0))
	return res
}
