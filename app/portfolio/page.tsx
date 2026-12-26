/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next'
import { Btn, H, Section } from '@/components/site/ui'
import data from '@/data/portfolio.json'
import { wa } from '@/lib/site'

export const metadata: Metadata = {
	title: 'Our Work | AC and Fridge Jobs in Thiruvalla - Cool Wind',
	description: 'AC installations, AC repairs and fridge repairs by Cool Wind across Thiruvalla and Pathanamthitta.',
	alternates: { canonical: '/portfolio' },
}

const KINDS: Record<string, string> = { installation: 'Installation', ac_repair: 'AC repair', refrigerator_repair: 'Fridge repair', spare_parts: 'Spare parts' }
const WORK = [
	{ title: 'AC installation and repair', href: '/services/ac-repair', img: 'indoor', alt: 'A white split AC on a wall', bg: 'var(--ice)', pos: '50% 50%' },
	{ title: 'Fridge repair', href: '/services/refrigerator-repair', img: 'fridge', alt: 'A blue fridge with its door open', bg: 'var(--blue)', pos: '50% 48%' },
	{ title: 'Spare parts', href: '/services/spare-parts', img: 'explode', alt: 'An AC unit taken apart to show its parts', bg: 'var(--navy)', pos: '50% 50%' },
]

/** To add a job, add it to data/portfolio.json. Put its photo in public/img/jobs and set "image" to "/img/jobs/name.webp". */
export default function PortfolioPage() {
	return (
		<>
			<section style={{ background: 'var(--mist)', paddingBlock: 'clamp(44px, 6vw, 88px)' }}><div className="wrap split" style={{ alignItems: 'flex-end' }}>
				<div style={{ flex: '1.6 1 min(420px, 100%)' }}><H as="h1" size="xl">Our work</H></div>
				<p className="lead" style={{ flex: '1 1 320px' }}>Repairs and installations in homes and businesses across Thiruvalla and Pathanamthitta.</p>
			</div></section>
			<Section>
				<div style={{ display: 'grid', gap: 'clamp(56px, 6vw, 88px)' }}>
					{data.projects.map((p) => {
						const when = new Date(p.date).toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })
						const words = <><p style={{ margin: 0, fontWeight: 650 }}>{KINDS[p.category] || 'Job'}, {when}</p><h2 className="h" style={{ marginTop: 18, fontSize: p.image ? 'clamp(32px, 3.8vw, 54px)' : 'clamp(44px, 7.4vw, 108px)' }}>{p.title}</h2><p style={{ margin: '22px 0 0', fontSize: 'clamp(18px, 1.6vw, 22px)', lineHeight: 1.5, maxWidth: '30em' }}>{p.description}</p></>
						return p.image
							? <article key={p.id} className="split" style={{ alignItems: 'flex-end', gap: '28px clamp(32px, 5vw, 72px)' }}><img src={p.image} alt={p.title} loading="lazy" style={{ flex: '2 1 min(460px, 100%)', minWidth: 0, width: '100%', height: 'clamp(280px, 40vw, 560px)', objectFit: 'cover', borderRadius: 32 }} /><div style={{ flex: '1 1 280px' }}>{words}</div></article>
							: <article key={p.id} className="panel" style={{ background: 'var(--yellow)', padding: 'clamp(28px, 5vw, 72px)' }}>{words}</article>
					})}
				</div>
			</Section>
			<Section style={{ paddingTop: 0 }}>
				<H>The jobs we do most</H>
				<div className="row" style={{ marginTop: 'clamp(32px, 4vw, 56px)' }}>
					{WORK.map((w) => (
						<article key={w.href} className={`panel svc ${w.bg.includes('navy') ? 'dark' : ''}`} style={{ flex: '1 1 min(300px, 100%)', background: w.bg }}>
							<div className="panel-pad" style={{ paddingBottom: 0 }}><h3 className="h h-xs">{w.title}</h3></div>
							<img src={`/img/${w.img}.webp`} alt={w.alt} loading="lazy" style={{ height: 'auto', aspectRatio: '1.25', objectFit: w.img === 'explode' ? 'contain' : 'cover', objectPosition: w.pos }} />
							<div className="panel-pad" style={{ paddingTop: 24 }}><Btn href={w.href} kind={w.bg.includes('navy') ? 'yellow' : 'navy'}>See prices</Btn></div>
						</article>
					))}
				</div>
				<div style={{ marginTop: 28 }}><Btn href={wa('Hi Cool Wind, can you send me photos of some of your recent jobs?')} kind="line">Ask for photos of recent jobs</Btn></div>
			</Section>
		</>
	)
}
