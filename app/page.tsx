/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import HomeHero from '@/components/site/HomeHero'
import ProblemPicker from '@/components/site/ProblemPicker'
import TakeApart from '@/components/site/TakeApart'
import { Btn, CallBtn, Facts, H, Quote, Section, Towns } from '@/components/site/ui'
import { BUSINESS, GOOGLE_REVIEWS, wa } from '@/lib/site'
import Link from 'next/link'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const STEPS = [
	['Tell us what’s wrong', 'Send a WhatsApp message or call. A photo of the unit helps.'],
	['Get a quote', 'We reply within 2 hours during working hours.'],
	['We come and fix it', 'The same day for most repairs, with a 6 month warranty on parts and labour.'],
]

export default function HomePage() {
	return (
		<>
			<HomeHero />
			<div style={{ height: 'clamp(28px, 5vw, 72px)' }} />
			<ProblemPicker />
			<Section>
				<H>We fix the two things a Kerala summer can’t do without</H>
				<div className="row" style={{ marginTop: 'clamp(32px, 4vw, 56px)' }}>
					<article className="panel svc ice" style={{ flex: '1.5 1 min(480px, 100%)' }}>
						<div className="panel-pad" style={{ paddingBottom: 0 }}><H as="h3" size="s">AC repair and installation</H><p style={{ margin: '14px 0 0', maxWidth: '30em', color: '#2C4857' }}>Split and window AC. Gas charging, leaks, cleaning, PCB and compressor work, new installation and yearly maintenance.</p></div>
						<img src="/img/indoor.webp" alt="A white split AC on a wall" loading="lazy" style={{ aspectRatio: '1.7', margin: '-10px 0' }} />
						<div className="panel-pad foot"><div><div className="price">₹500 to ₹5,000</div><div className="small" style={{ color: '#2C4857' }}>Basic service from ₹500</div></div><Btn href="/services/ac-repair" kind="navy">See AC repair</Btn></div>
					</article>
					<article className="panel svc" style={{ flex: '1 1 min(340px, 100%)', background: 'var(--blue)' }}>
						<div className="panel-pad" style={{ paddingBottom: 0 }}><H as="h3" size="s">Fridge repair</H><p style={{ margin: '14px 0 0', color: '#2C4857' }}>Cooling faults, leaks, noise, door seals, defrost and compressors.</p></div>
						<img src="/img/fridge.webp" alt="An open blue fridge full of food" loading="lazy" style={{ aspectRatio: '1 / 1.06', margin: '-24px 0 -10px', objectPosition: '50% 62%' }} />
						<div className="panel-pad foot"><div><div className="price">₹600 to ₹8,000</div><div className="small" style={{ color: '#2C4857' }}>Depends on the fault</div></div><Btn href="/services/refrigerator-repair" kind="navy">See fridge repair</Btn></div>
					</article>
				</div>
				<div className="row" style={{ marginTop: 20 }}>
					<article className="panel panel-pad dark" style={{ flex: '1 1 min(340px, 100%)', minHeight: 420, position: 'relative', background: '#7A3F07', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 28 }}>
						<img src="/img/room_hot.webp" alt="" loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '88% 50%' }} />
						<div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(48,20,0,.78), rgba(48,20,0,.42) 60%, rgba(48,20,0,.62))' }} />
						<div style={{ position: 'relative' }}><H as="h3" size="s">Can’t wait till morning?</H><p style={{ margin: '14px 0 0', maxWidth: '24em' }}>For urgent repairs, call at any time, day or night.</p></div>
						<div style={{ position: 'relative' }}><CallBtn /></div>
					</article>
					<article className="panel" style={{ flex: '1.5 1 min(480px, 100%)', background: 'var(--butter)', display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
						<div className="panel-pad" style={{ flex: '1 1 280px', boxSizing: 'border-box' }}><H as="h3" size="s">Second-hand, tested first</H><p style={{ margin: '14px 0 22px', color: '#2C4857' }}>Refurbished AC units and fridges with a 3 month warranty. Installation included, and we take exchanges.</p><Btn href={wa('Hi Cool Wind, which second-hand appliances do you have in stock?')} kind="navy">Ask what’s in stock</Btn></div>
						<div style={{ flex: '1.2 1 300px', minWidth: 0 }}><img src="/img/unit.webp" alt="A white AC outdoor unit" loading="lazy" style={{ display: 'block', width: '116%', height: 'auto', margin: '-4% -6%' }} /></div>
					</article>
				</div>
			</Section>
			<TakeApart />
			<Section>
				<H>From warm to working</H>
				<ol className="grid" style={{ margin: 'clamp(36px, 4.5vw, 64px) 0 0', padding: 0, listStyle: 'none', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))' }}>
					{STEPS.map(([t, p], i) => <li key={t} className="rule"><div className="step-n">{i + 1}</div><H as="h3" size="xs">{t}</H><p className="muted" style={{ margin: '8px 0 0' }}>{p}</p></li>)}
				</ol>
			</Section>
			<Section className="ice">
				<Facts />
				<div className="split" style={{ marginTop: 'clamp(64px, 8vw, 116px)', alignItems: 'flex-end', gap: '48px clamp(40px, 6vw, 96px)' }}>
					<div style={{ flex: '1.9 1 min(460px, 100%)' }}><Quote {...GOOGLE_REVIEWS[0]} size="clamp(44px, 6.6vw, 98px)" /></div>
					<div style={{ flex: '1 1 260px', display: 'flex', flexDirection: 'column', gap: 40 }}>
						<Quote {...GOOGLE_REVIEWS[1]} size="clamp(26px, 2.4vw, 34px)" />
						<div className="rule"><p style={{ margin: 0, fontSize: 19, lineHeight: 1.45 }}><strong>{BUSINESS.googleRating.value} out of 5</strong> on Google, from {BUSINESS.googleRating.count} reviews.</p><Link href="/testimonials" style={{ display: 'inline-block', marginTop: 8, padding: '8px 0', fontWeight: 650, textDecoration: 'underline', textUnderlineOffset: 5 }}>Read the reviews</Link></div>
					</div>
				</div>
			</Section>
			<Towns />
		</>
	)
}
