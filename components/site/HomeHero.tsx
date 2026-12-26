/* eslint-disable @next/next/no-img-element */
'use client'

import { useEffect, useRef, useState } from 'react'
import { Btn, CallBtn } from './ui'

/** The room starts hot and cools by itself once. The visitor can take over the slider at any time. */
export default function HomeHero() {
	const [v, setV] = useState(0)
	const raf = useRef(0)
	const cool = useRef<HTMLImageElement>(null)
	const stop = () => cancelAnimationFrame(raf.current)

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(100); return }
		let off = false
		const run = () => {
			if (off) return
			const start = performance.now() + 900
			const tick = (now: number) => {
				const x = Math.max(0, Math.min(1, (now - start) / 2800))
				if (x > 0) setV(Math.round((x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2) * 100))
				if (x < 1) raf.current = requestAnimationFrame(tick)
			}
			raf.current = requestAnimationFrame(tick)
		}
		const img = cool.current
		if (img?.decode) img.decode().then(run, run); else run()
		return () => { off = true; stop() }
	}, [])

	const temp = Math.round(34 - v / 10)
	return (
		<section className="room dark">
			<div className="layer hot"><img src="/img/room_hot.webp" alt="" width={1840} height={1035} fetchPriority="high" /></div>
			<div className="layer cool" style={{ opacity: v / 100 }}><img ref={cool} src="/img/room_cool.webp" alt="A living room with a split AC blowing cold air" width={1840} height={1035} fetchPriority="high" /></div>
			<div className="shade" />
			<div className="copy">
				<div className="rise" style={{ maxWidth: 720 }}>
					<h1 className="h" style={{ fontSize: 'clamp(50px, 6.9vw, 108px)', lineHeight: 0.94, letterSpacing: '-0.045em' }}>Cold again, often the same day.</h1>
					<p className="lead" style={{ maxWidth: '27em', fontSize: 'clamp(18px, 1.55vw, 22px)' }}>AC and fridge repair, installation and genuine spare parts across Thiruvalla and Pathanamthitta.</p>
					<div className="actions"><Btn href="#problem" big>Tell us the problem</Btn><CallBtn kind="line" big className="wide" /></div>
				</div>
				<div className="thermo">
					<div className="top">
						<label htmlFor="cw-temp">{v < 30 ? 'Before we come' : v < 80 ? 'Cooling down' : 'After we’ve been'}<br /><span>Drag to cool the room</span></label>
						<output htmlFor="cw-temp" aria-live="off">{temp}°</output>
					</div>
					<input id="cw-temp" type="range" min={0} max={100} value={v} aria-valuetext={`${temp} degrees`} onPointerDown={stop} onChange={(e) => { stop(); setV(Number(e.target.value)) }} />
				</div>
			</div>
		</section>
	)
}
