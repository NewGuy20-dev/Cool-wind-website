'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BUSINESS, TEL, wa } from '@/lib/site'
import { Btn, CallBtn, H, Logo } from './ui'

const WITH_BAND = ['/', '/services', '/services/ac-repair', '/services/refrigerator-repair', '/services/spare-parts', '/services/spare-parts/ac', '/services/spare-parts/refrigerator', '/portfolio', '/testimonials', '/about']

export default function SiteFooter() {
	const path = usePathname() || '/'
	const towns = `${BUSINESS.towns.slice(0, -1).join(', ')} and ${BUSINESS.towns[BUSINESS.towns.length - 1]}`
	return (
		<>
			{WITH_BAND.includes(path) && (
				<section className="band"><div className="wrap">
					<div style={{ flex: '1 1 480px', minWidth: 0 }}><H size="l">Something not cooling?</H><p style={{ margin: '20px 0 0', fontSize: 20, lineHeight: 1.5 }}>Call or message us, {BUSINESS.hours}. Urgent? Call at any time.</p></div>
					<div className="actions"><CallBtn kind="navy" big /><Btn href={wa()} kind="line" big>WhatsApp us</Btn></div>
				</div></section>
			)}
			<footer className="site-footer dark"><div className="wrap">
				<div className="cells">
					<div className="full"><Link href="/" className="brand"><Logo blue="#71C0DD" green="#E9E75C" />Cool Wind</Link><p style={{ margin: '14px 0 0', maxWidth: '24em' }}>AC and fridge repair, installation and spare parts in Thiruvalla since 2009.</p></div>
					<nav aria-label="Services"><h2>Services</h2><Link href="/services/ac-repair">AC repair and installation</Link><Link href="/services/refrigerator-repair">Fridge repair</Link><Link href="/services/spare-parts">Spare parts</Link><Link href="/services">All services</Link></nav>
					<nav aria-label="Company"><h2>Company</h2><Link href="/portfolio">Our work</Link><Link href="/testimonials">Reviews</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav>
					<div className="full"><h2>Where we work</h2><p style={{ margin: 0 }}>{towns}</p></div>
				</div>
				<p className="small" style={{ margin: '52px 0 0' }}>© {new Date().getFullYear()} {BUSINESS.name}</p>
			</div></footer>
			<div className="callbar"><a className="btn btn-navy" href={TEL}>Call</a><Btn href={wa()}>WhatsApp</Btn></div>
		</>
	)
}
