/**
 * Signed login cookie for the dashboard. Uses Web Crypto so it runs in middleware and in route handlers.
 * The cookie is signed with ADMIN_PASSWORD, so changing the password signs everyone out.
 */
export const ADMIN_COOKIE = 'cw_admin'
export const SESSION_SECONDS = 60 * 60 * 24 * 7

const enc = new TextEncoder()
async function sign(value: string, secret: string) {
	const key = await crypto.subtle.importKey('raw', enc.encode(`cool-wind-admin:${secret}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
	const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(value)))
	return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}
/** Compares without stopping at the first difference, so timing gives nothing away. */
function same(a: string, b: string) {
	let diff = a.length ^ b.length
	for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ (b.charCodeAt(i % (b.length || 1)) || 0)
	return diff === 0
}

export async function passwordMatches(given: string) {
	const secret = process.env.ADMIN_PASSWORD
	return Boolean(secret) && same(await sign('password:' + given, secret!), await sign('password:' + secret, secret!))
}
export async function createSession() {
	const expires = String(Date.now() + SESSION_SECONDS * 1000)
	return `${expires}.${await sign('session:' + expires, process.env.ADMIN_PASSWORD!)}`
}
export async function sessionValid(token?: string) {
	const secret = process.env.ADMIN_PASSWORD
	const [expires, mac] = (token || '').split('.')
	if (!secret || !mac || !(Number(expires) > Date.now())) return false
	return same(mac, await sign('session:' + expires, secret))
}
