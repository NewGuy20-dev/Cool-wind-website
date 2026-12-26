/* eslint-disable @next/next/no-img-element */
'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { Btn, H, PartLabels, PartsView } from './ui'

const FRAMES = 48
const PER_SHEET = 6 // two columns, three rows
const W = 1250
const FRAME_H = 600
const clamp = (n: number) => Math.max(0, Math.min(1, n))

function Head({ children }: { children: ReactNode }) {
	return (
		<div className="wrap" style={{ width: '100%', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '18px 64px' }}>
			<div style={{ flex: '1.6 1 440px', minWidth: 0 }}>{children}</div>
			<div style={{ flex: '1 1 320px', minWidth: 0 }}>
				<p style={{ margin: '0 0 18px', fontSize: 'clamp(17px, 1.4vw, 19px)', lineHeight: 1.5, color: '#C3DAE4' }}>Genuine spare parts for AC units and fridges, with a 6 month warranty. Fitted by us, or supplied to you.</p>
				<Btn href="/services/spare-parts">See spare parts</Btn>
			</div>
		</div>
	)
}

/** A rendered AC turns and comes apart as the page scrolls. With reduced motion, the finished picture shows instead. */
export default function TakeApart() {
	const root = useRef<HTMLDivElement>(null)
	useEffect(() => {
		const el = root.current!
		const wrap = el.querySelector<HTMLElement>('.stage-wrap')!
		const stage = el.querySelector<HTMLElement>('.stage')!
		const labels = el.querySelector<HTMLElement>('.labels')!
		const sheets = [...el.querySelectorAll<HTMLImageElement>('.sheet')]
		const ctx = el.querySelector('canvas')!.getContext('2d')!
		let raf = 0, cur = 0, last = -1
		const loop = () => {
			raf = requestAnimationFrame(loop)
			const r = el.getBoundingClientRect(), vh = wrap.offsetHeight
			if (!vh) return
			const target = clamp((-r.top + vh * 0.25) / (r.height - vh * 1.05))
			cur += (target - cur) * 0.16
			if (Math.abs(target - cur) < 0.0008) cur = target
			const f = Math.round(cur * (FRAMES - 1))
			if (f !== last) {
				const sheet = sheets[Math.floor(f / PER_SHEET)], k = f % PER_SHEET
				if (sheet.complete && sheet.naturalWidth) {
					ctx.clearRect(0, 0, W, FRAME_H)
					ctx.drawImage(sheet, (k % 2) * W, Math.floor(k / 2) * FRAME_H, W, FRAME_H, 0, 0, W, FRAME_H)
					last = f
				}
			}
			labels.style.opacity = String(clamp((cur - 0.95) / 0.05))
			// On a narrow screen, start closer in so the unit fills the width.
			stage.style.transform = window.innerWidth < 860 ? `scale(${1.8 - 0.78 * clamp((cur - 0.3) / 0.6)})` : ''
		}
		// Only run while the section is close to the screen.
		const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop) }, { rootMargin: '60% 0px' })
		io.observe(el)
		return () => { io.disconnect(); cancelAnimationFrame(raf) }
	}, [])
	return (
		<>
			<section className="still navy section"><Head><H>We can replace any part inside your AC</H></Head><div style={{ marginTop: 'clamp(20px, 3vw, 44px)' }}><PartsView /></div></section>
			<section ref={root} className="pin navy dark">
				<div className="stage-wrap">
					<Head><H>We can replace any part inside your AC</H></Head>
					<div className="mid"><div className="stage" role="img" aria-label="An AC outdoor unit coming apart into its casing, condenser coil, compressor, fan motor, fan blades and front panel">
						{Array.from({ length: FRAMES / PER_SHEET }, (_, i) => <img key={i} className="sheet" src={`/img/seq${i}.webp`} alt="" loading="lazy" decoding="async" />)}
						<canvas width={W} height={FRAME_H} />
						<div className="labels"><PartLabels /></div>
					</div></div>
				</div>
			</section>
		</>
	)
}
