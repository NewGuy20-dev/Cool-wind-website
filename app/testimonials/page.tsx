import type { Metadata } from 'next'
import { Btn, Facts, H, Quote, Section, Stars } from '@/components/site/ui'
import { BUSINESS, GOOGLE_REVIEWS } from '@/lib/site'

export const metadata: Metadata = {
	title: 'Customer Reviews | Cool Wind Services, Thiruvalla',
	description: 'What customers in Thiruvalla say about Cool Wind on Google, and how to leave your own review.',
	alternates: { canonical: '/testimonials' },
}
export const revalidate = 600

/** Example rows that sql/08_testimonials_schema.sql adds to a new database. They are not real customers, so never show them. */
const SEED_NAMES = ['Priya M.', 'Ravi K.', 'Sarah J.', 'Anil R.', 'Meera S.', 'Thomas V.', 'Lakshmi P.', 'Rajesh M.']

type SiteReview = { id: string; customer_name: string; review_text: string; rating: number }
async function siteReviews(): Promise<SiteReview[]> {
	try {
		const { queryTestimonials } = await import('@/lib/supabase/direct-query')
		const { data } = await queryTestimonials({ status: 'approved', limit: 60 })
		return ((data || []) as SiteReview[]).filter((r) => !SEED_NAMES.includes(r.customer_name?.trim()))
	} catch { return [] }
}

const TILE = { boxSizing: 'border-box', padding: 'clamp(28px, 3.6vw, 52px)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', minHeight: 'clamp(240px, 26vw, 360px)' } as const

export default async function TestimonialsPage() {
	const [first, second, third] = GOOGLE_REVIEWS
	const more = await siteReviews()
	return (
		<>
			<section style={{ background: 'var(--mist)', paddingBlock: 'clamp(36px, 5vw, 72px) clamp(56px, 7vw, 96px)' }}><div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '60px 64px' }}>
				<div style={{ flex: '1.5 1 min(440px, 100%)', minWidth: 0 }}>
					<h1 className="h" style={{ fontSize: 'clamp(44px, 5.8vw, 84px)' }}>What customers say on Google</h1>
					<div className="actions" style={{ marginTop: 34 }}><Btn href="/testimonials/add" big>Write a review</Btn><Btn href={BUSINESS.googleListing} kind="line" big>See us on Google</Btn></div>
				</div>
				<div>
					<div aria-hidden="true" style={{ fontFamily: 'var(--display)', fontSize: 'clamp(150px, 21vw, 300px)', lineHeight: 0.74, letterSpacing: '-0.07em', fontWeight: 700, margin: '0 .05em 0 -.04em' }}>{BUSINESS.googleRating.value}</div>
					<div style={{ marginTop: 34, display: 'flex', alignItems: 'center', gap: 14, fontSize: 19 }}><Stars value={BUSINESS.googleRating.value} size={26} />from {BUSINESS.googleRating.count} reviews</div>
				</div>
			</div></section>
			<Section style={{ paddingBlock: 'clamp(56px, 6vw, 88px)' }}>
				<div className="row">
					<div className="panel" style={{ flex: '1 1 100%', background: 'var(--yellow)', padding: 'clamp(28px, 5vw, 72px)' }}><Quote {...first} size="clamp(44px, 7.4vw, 108px)" /></div>
					<div className="panel ice" style={{ ...TILE, flex: '1.3 1 min(380px, 100%)' }}><Quote {...second} size="clamp(38px, 4.6vw, 66px)" /></div>
					<div className="panel" style={{ ...TILE, flex: '1 1 min(280px, 100%)', background: 'var(--blue)' }}><Quote {...third} size="clamp(38px, 4.6vw, 66px)" /></div>
				</div>
				{more.length > 0 && <div style={{ marginTop: 'clamp(56px, 6vw, 88px)' }}><H size="s">Left on this site</H><div className="grid" style={{ marginTop: 32, gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))' }}>{more.map((r) => <div key={r.id} className="rule"><Quote quote={r.review_text} name={r.customer_name} rating={r.rating} size="22px" /></div>)}</div></div>}
			</Section>
			<Section className="ice" style={{ paddingBlock: 'clamp(60px, 7vw, 100px)' }}><Facts /></Section>
		</>
	)
}
