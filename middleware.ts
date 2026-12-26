import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { ADMIN_COOKIE, sessionValid } from '@/lib/admin-session'

/** Everything that reads or changes customer data needs the dashboard login. */
function needsLogin(path: string, method: string) {
	if (path === '/api/admin/auth') return false
	if (path === '/api/tasks/auto-create') return false // written to by the chat assistant
	if (path === '/api/testimonials') return method !== 'POST' // customers can still send a review
	return ['/api/admin/', '/api/tasks', '/api/tickets', '/api/testimonials/', '/api/notifications', '/dashboard-wind-ops/'].some((p) => path.startsWith(p))
}

export async function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl

	if (needsLogin(pathname, request.method) && !(await sessionValid(request.cookies.get(ADMIN_COOKIE)?.value))) {
		return pathname.startsWith('/api/')
			? NextResponse.json({ error: 'Sign in to the dashboard first' }, { status: 401 })
			: NextResponse.redirect(new URL('/dashboard-wind-ops', request.url))
	}

	// Old language-prefixed links
	if (pathname.startsWith('/ml/') || pathname.startsWith('/en/')) {
		return NextResponse.redirect(new URL(pathname.replace(/^\/(ml|en)/, '') || '/', request.url))
	}
	return NextResponse.next()
}

export const config = {
	matcher: ['/((?!_next|_vercel|.*\\..*).*)', '/api/:path*'],
}
