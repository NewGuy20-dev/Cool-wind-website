/** Business details used across the public site. Change them here once. */
export const BUSINESS = {
	name: 'Cool Wind Services',
	phoneDisplay: '85472 29991',
	phoneE164: '+918547229991',
	whatsapp: '918547229991',
	hours: 'Monday to Saturday, 10 am to 6 pm',
	towns: ['Thiruvalla', 'Pathanamthitta', 'Kozhencherry', 'Mallappally', 'Chengannur', 'Adoor', 'Ranni', 'Kottayam'],
	googleListing: 'https://www.google.com/maps/search/?api=1&query=Cool+Wind+spare+parts+%26+Service+Thiruvalla',
	/** From the shop's Google listing, December 2026. */
	googleRating: { value: 4.5, count: 6 },
} as const

export const TEL = `tel:${BUSINESS.phoneE164}`
export const wa = (message = 'Hi Cool Wind, I need help with my appliance.') =>
	`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`

/**
 * Public address of the site, used for share previews, canonical links and the sitemap.
 * coolwind.co.in is no longer registered (checked December 2026), so this uses the Vercel address.
 * When a domain is connected again, set NEXT_PUBLIC_SITE_URL in Vercel and redeploy.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cool-wind-website.vercel.app').replace(/\/$/, '')

/** Real reviews from the shop's Google listing. */
export const GOOGLE_REVIEWS = [
	{ quote: 'Good service and reasonable rate', name: 'Remya Das', rating: 5 },
	{ quote: 'Quality good', name: 'Sethu Sivan', rating: 4 },
	{ quote: 'Good', name: 'Joju AR', rating: 5 },
] as const

/** Example rows that sql/08_testimonials_schema.sql adds to a new database. They are not real customers, so the site never shows them. */
export const EXAMPLE_REVIEWERS = ['Priya M.', 'Ravi K.', 'Sarah J.', 'Anil R.', 'Meera S.', 'Thomas V.', 'Lakshmi P.', 'Rajesh M.']
