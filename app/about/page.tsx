/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import { Facts, H, Section } from '@/components/site/ui'

export const metadata: Metadata = {
	title: 'About Cool Wind | AC and Fridge Repair in Thiruvalla Since 2009',
	description: 'Cool Wind opened in Thiruvalla in 2009. We repair and install AC units, fix fridges, and supply genuine spare parts across Pathanamthitta district.',
	alternates: { canonical: '/about' },
}

const YEARS = [['2009', 'Cool Wind opens in Thiruvalla'], ['2012', 'We start covering Pathanamthitta district'], ['2015', 'We begin supplying spare parts'], ['2018', 'We add refurbished appliances'], ['2024', 'We pass 1,000 customers']]
const VALUES = [['Customers first', 'We’re not done until you’re happy with the repair.'], ['Genuine parts', 'Good parts and careful work, with a 6 month warranty.'], ['On time', 'The same day for most repairs in Thiruvalla and Pathanamthitta.'], ['Skilled technicians', 'Trained people with years on every major brand.']]

export default function AboutPage() {
	return (
		<>
			<section style={{ background: 'var(--mist)', paddingTop: 'clamp(44px, 6vw, 88px)' }}><div className="wrap">
				<H as="h1" size="xl" style={{ maxWidth: '11em' }}>Keeping Thiruvalla cool since 2009</H>
				<img src="/img/room_cool.webp" alt="A cool living room with a split AC running" fetchPriority="high" style={{ display: 'block', marginTop: 'clamp(36px, 4.5vw, 64px)', width: '100%', height: 'clamp(300px, 46vw, 640px)', objectFit: 'cover', objectPosition: '80% 40%', borderRadius: '32px 32px 0 0' }} />
			</div></section>
			<Section>
				<div className="split">
					<div style={{ flex: '1 1 min(380px, 100%)' }}><H>A small repair shop that kept growing</H></div>
					<div style={{ flex: '1.1 1 min(420px, 100%)', fontSize: 20 }}><p style={{ margin: 0 }}>Cool Wind opened in 2009 to give people in Thiruvalla honest, reliable AC and fridge repair.</p><p style={{ margin: '20px 0 0' }}>Today we also install new units, supply genuine spare parts and sell tested second-hand appliances. We’re still local, and we still answer the phone ourselves.</p></div>
				</div>
				<div style={{ marginTop: 'clamp(48px, 6vw, 88px)' }}><Facts /></div>
			</Section>
			<Section className="ice">
				<H>How we got here</H>
				<ol style={{ margin: 'clamp(32px, 4vw, 56px) 0 0', padding: 0, listStyle: 'none' }}>
					{YEARS.map(([y, t]) => <li key={y} style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 48px', padding: '30px 0', borderTop: '1px solid #B9CFDA' }}><span className="h" style={{ flex: '0 0 200px', fontSize: 'clamp(44px, 4.8vw, 68px)', letterSpacing: '-0.045em' }}>{y}</span><span style={{ flex: '1 1 280px', alignSelf: 'center', fontSize: 21 }}>{t}</span></li>)}
				</ol>
			</Section>
			<Section>
				<H>What you can expect</H>
				<div className="grid" style={{ marginTop: 'clamp(36px, 4.5vw, 64px)', gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))' }}>
					{VALUES.map(([t, p]) => <div key={t} className="rule"><H as="h3" size="xs">{t}</H><p className="muted" style={{ margin: '8px 0 0' }}>{p}</p></div>)}
				</div>
			</Section>
		</>
	)
}
