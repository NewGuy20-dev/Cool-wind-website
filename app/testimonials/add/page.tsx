import type { Metadata } from 'next'
import ReviewForm from '@/components/site/ReviewForm'
import { H } from '@/components/site/ui'

export const metadata: Metadata = {
	title: 'Write a Review | Cool Wind Services',
	description: 'Tell us how your AC or fridge repair went.',
	alternates: { canonical: '/testimonials/add' },
}

export default function AddReviewPage() {
	return (
		<section style={{ background: 'var(--mist)', paddingBlock: 'clamp(48px, 6vw, 96px)' }}><div className="wrap split" style={{ gap: '48px clamp(40px, 7vw, 110px)' }}>
			<div style={{ flex: '1 1 min(360px, 100%)' }}><H as="h1" size="l">How did we do?</H><p className="lead" style={{ margin: '22px 0 0', maxWidth: '28em' }}>Your review helps other people in Thiruvalla choose who to call. We check each one before it goes on the site.</p></div>
			<div style={{ flex: '1.15 1 min(420px, 100%)' }}><ReviewForm /></div>
		</div></section>
	)
}
