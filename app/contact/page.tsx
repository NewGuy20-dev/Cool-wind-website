import type { Metadata } from 'next'
import CallbackForm from '@/components/site/CallbackForm'
import { Btn, H, Section, Towns } from '@/components/site/ui'
import { BUSINESS, TEL, wa } from '@/lib/site'

export const metadata: Metadata = {
	title: 'Contact Cool Wind | AC and Fridge Repair in Thiruvalla',
	description: 'Call or WhatsApp Cool Wind on +91 85472 29991 for AC repair, fridge repair and spare parts in Thiruvalla and Pathanamthitta.',
	alternates: { canonical: '/contact' },
}

const FAQ = [
	['How fast do you reply?', 'Within 2 hours during working hours. For most repairs we can come the same day.'],
	['Is there a warranty on repairs?', 'Yes, 6 months on both parts and labour. We only use genuine parts.'],
	['Do you take urgent calls?', 'Yes. Call us directly, at any time, for the fastest answer.'],
	['Which areas do you cover?', `${BUSINESS.towns.slice(0, -1).join(', ')} and ${BUSINESS.towns[BUSINESS.towns.length - 1]}. Live nearby? Call and ask.`],
	['How can I pay?', 'Cash, UPI or any major digital payment.'],
]

export default function ContactPage() {
	return (
		<>
			<section style={{ background: 'var(--mist)', paddingBlock: 'clamp(44px, 6vw, 88px)' }}><div className="wrap split" style={{ gap: '48px clamp(40px, 7vw, 110px)' }}>
				<div style={{ flex: '1 1 min(380px, 100%)' }}>
					<H as="h1" size="l">Tell us what’s not cooling</H>
					<a href={TEL} className="h" style={{ display: 'inline-block', marginTop: 36, padding: '4px 0', fontSize: 'clamp(31px, 3.4vw, 48px)', lineHeight: 1.15, textDecoration: 'underline', textDecorationThickness: 3, textUnderlineOffset: 8, textDecorationColor: 'var(--sky)' }}>{BUSINESS.phoneDisplay}</a>
					<p style={{ margin: '22px 0 28px', fontSize: 19 }}>{BUSINESS.hours}.<br />For urgent repairs, call at any time.</p>
					<Btn href={wa()} kind="navy">WhatsApp us</Btn>
				</div>
				<div style={{ flex: '1.1 1 min(420px, 100%)' }}><CallbackForm /></div>
			</div></section>
			<Towns />
			<Section className="ice"><div className="split">
				<div style={{ flex: '1 1 300px' }}><H>Common questions</H></div>
				<div style={{ flex: '1.8 1 min(460px, 100%)' }}>{FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
			</div></Section>
		</>
	)
}
