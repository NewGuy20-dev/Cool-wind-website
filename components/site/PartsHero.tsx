import type { ReactNode } from 'react'
import { Btn, CallBtn, H, PartsView } from './ui'

export default function PartsHero({ title, lead, crumb }: { title: string; lead: string; crumb: ReactNode }) {
	return (
		<section className="navy dark" style={{ paddingBlock: 'clamp(40px, 5vw, 72px) clamp(56px, 6vw, 90px)' }}>
			<div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '28px 64px' }}>
				<div style={{ flex: '1.6 1 min(460px, 100%)', minWidth: 0 }}>{crumb}<H as="h1" size="l">{title}</H></div>
				<div style={{ flex: '1 1 320px', minWidth: 0 }}><p style={{ margin: '0 0 24px', fontSize: 19, lineHeight: 1.55, color: '#C3DAE4' }}>{lead}</p><div className="actions"><Btn href="#problem">Ask for a part</Btn><CallBtn kind="line" className="wide" /></div></div>
			</div>
			<div style={{ marginTop: 'clamp(12px, 2vw, 28px)' }}><PartsView /></div>
		</section>
	)
}
