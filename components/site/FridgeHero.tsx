/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react'
import { H } from './ui'

export default function FridgeHero({ title, lead, crumb, actions }: { title: string; lead: string; crumb: ReactNode; actions: ReactNode }) {
	return (
		<section style={{ background: 'linear-gradient(180deg, #EAF2F6 0%, #DFEBF1 60%, #D3E2EA 100%)', overflow: 'clip' }}>
			<div className="wrap" style={{ maxWidth: 1360, paddingBlock: 'clamp(36px, 4.5vw, 64px) clamp(84px, 11vw, 150px)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'clamp(28px, 4vw, 56px)' }}>
				<div style={{ flex: '1 1 min(400px, 100%)', minWidth: 0 }}>
					{crumb}<H as="h1" size="l">{title}</H>
					<p className="lead" style={{ margin: '24px 0 32px', maxWidth: '33em' }}>{lead}</p>
					<div className="actions">{actions}</div>
				</div>
				<div style={{ flex: '1 1 min(400px, 100%)', minWidth: 0 }}><img src="/img/fridge.webp" alt="A blue fridge with its door open, full of food" fetchPriority="high" style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '1120 / 1200', objectFit: 'cover', objectPosition: '50% 62%' }} /></div>
			</div>
		</section>
	)
}
