/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import { Btn, CallBtn, H, RoomHero, Section, Towns } from '@/components/site/ui'
import { wa } from '@/lib/site'

export const metadata: Metadata = {
	title: 'AC and Fridge Services in Thiruvalla | Cool Wind Services',
	description: 'AC repair and installation, fridge repair, genuine spare parts and tested second-hand appliances in Thiruvalla and Pathanamthitta. Call +91 85472 29991.',
	alternates: { canonical: '/services' },
}

const SERVICES: { title: string; text: string; price: string; note: string; href: string; cta: string; img: string; alt: string; bg: string; style: CSSProperties }[] = [
	{ title: 'AC repair and installation', text: 'Split and window AC, from cleaning and gas charging to PCB, compressor and new installation work. Yearly maintenance contracts too.', price: '₹500 to ₹5,000', note: 'Basic service from ₹500', href: '/services/ac-repair', cta: 'See AC repair', img: 'indoor', alt: 'A white split AC on a wall', bg: 'var(--ice)', style: { aspectRatio: '1.45' } },
	{ title: 'Fridge repair', text: 'Cooling faults, water leaks, noise, door seals, ice makers, thermostats and compressors.', price: '₹600 to ₹8,000', note: 'Depends on the fault', href: '/services/refrigerator-repair', cta: 'See fridge repair', img: 'fridge', alt: 'A blue fridge with its door open', bg: 'var(--blue)', style: { aspectRatio: '1.2', objectPosition: '50% 48%' } },
	{ title: 'Spare parts', text: 'Genuine parts for all major brands, delivered the same day in Thiruvalla. Bulk orders for service centres.', price: '6 month warranty', note: 'Fitting available', href: '/services/spare-parts', cta: 'See spare parts', img: 'explode', alt: 'An AC unit taken apart to show its parts', bg: 'var(--navy)', style: { aspectRatio: '1.45', objectFit: 'contain' } },
	{ title: 'Second-hand appliances', text: 'Refurbished and tested before sale. Exchange offers, with installation included.', price: '3 month warranty', note: 'Ask what’s in stock today', href: wa('Hi Cool Wind, which second-hand appliances do you have in stock?'), cta: 'Ask on WhatsApp', img: 'unit', alt: 'A white AC outdoor unit', bg: '#E9E9A8', style: { aspectRatio: '1.45' } },
]

export default function ServicesPage() {
	return (
		<>
			<RoomHero scene="wipe" title="If it cools, we can fix it" lead="Repairs, installation, parts and tested second-hand appliances, for homes and businesses in and around Thiruvalla." actions={<><Btn href="/#problem" big>Tell us the problem</Btn><CallBtn kind="line" big className="wide" /></>} />
			<Section>
				<div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(72px, 9vw, 130px)' }}>
					{SERVICES.map((s, i) => (
						<article key={s.title} className="split" style={{ gap: '32px clamp(32px, 6vw, 92px)', flexDirection: i % 2 ? 'row-reverse' : 'row' }}>
							<div className="panel" style={{ flex: '1.15 1 min(420px, 100%)', background: s.bg, display: 'flex', alignItems: 'center' }}><img src={`/img/${s.img}.webp`} alt={s.alt} loading="lazy" style={{ display: 'block', width: '100%', height: 'auto', objectFit: 'cover', ...s.style }} /></div>
							<div style={{ flex: '1 1 min(380px, 100%)', alignSelf: 'center' }}>
								<h2 className="h" style={{ fontSize: 'clamp(32px, 3.8vw, 54px)' }}>{s.title}</h2>
								<p className="muted" style={{ margin: '18px 0 26px', fontSize: 19, lineHeight: 1.55 }}>{s.text}</p>
								<p className="price" style={{ margin: 0 }}>{s.price}</p><p className="small muted" style={{ margin: '2px 0 26px' }}>{s.note}</p>
								<Btn href={s.href} kind="navy">{s.cta}</Btn>
							</div>
						</article>
					))}
				</div>
			</Section>
			<Towns />
		</>
	)
}
