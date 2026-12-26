'use client'

import { useState } from 'react'
import { wa } from '@/lib/site'
import { Btn } from './ui'

type Kind = 'ac' | 'fridge' | 'part'
const DATA: Record<Kind, { label: string; noun: string; list: Record<string, string> }> = {
	ac: { label: 'AC', noun: 'my AC', list: { 'Not cooling': 'is not cooling', 'Leaking water': 'is leaking water', 'Strange noise': 'is making a strange noise', 'Won’t turn on': 'won’t turn on', 'Needs a service': 'needs a service', 'New installation': '' } },
	fridge: { label: 'Fridge', noun: 'my fridge', list: { 'Not cooling': 'is not cooling', 'Leaking water': 'is leaking water', 'Strange noise': 'is making a strange noise', 'Won’t turn on': 'won’t turn on', 'Door won’t seal': 'has a door that won’t seal', 'Too much ice': 'is building up too much ice' } },
	part: { label: 'Spare part', noun: '', list: { 'AC part': 'an AC part', 'Fridge part': 'a fridge part', 'Bulk order': 'a bulk order of parts' } },
}
function quote(kind: Kind, problem: string): [string, string, string] {
	if (kind === 'part') return ['Spare part price', 'Ask for a quote', 'Send the brand and model if you have them.']
	if (kind === 'fridge') return ['Usual fridge repair price', '₹600 to ₹8,000', 'The final price depends on the unit and the fault.']
	if (problem === 'New installation') return ['AC installation price', 'Ask for a quote', 'It depends on the unit and your room.']
	if (problem === 'Needs a service') return ['Usual AC service price', '₹500 to ₹1,500', 'Cleaning, filters and a performance check.']
	return ['Usual AC repair price', '₹1,000 to ₹5,000', 'The final price depends on the unit and the fault.']
}

export default function ProblemPicker({ kind: first = 'ac', problem: firstProblem }: { kind?: Kind; problem?: string }) {
	const [kind, setKind] = useState<Kind>(first)
	const [problem, setProblem] = useState(firstProblem || Object.keys(DATA[first].list)[0])
	const d = DATA[kind]
	const message = kind === 'part' ? `Hi Cool Wind, I need ${d.list[problem]}. Can you tell me the price?`
		: problem === 'New installation' ? 'Hi Cool Wind, I need a new AC installed. When can you come, and what will it cost?'
			: `Hi Cool Wind, ${d.noun} ${d.list[problem]}. When can you come and check it?`
	const [priceLabel, price, priceNote] = quote(kind, problem)
	return (
		<section id="problem" className="wrap" style={{ scrollMarginTop: 24, paddingInline: 'clamp(10px, 4.4vw, 60px)' }}>
			<div className="picker">
				<div style={{ flex: '1.4 1 400px', minWidth: 0 }}>
					<h2 className="h" style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}>{kind === 'part' ? 'Which part do you need?' : 'What’s going wrong?'}</h2>
					<p className="muted" style={{ margin: '12px 0 28px' }}>Pick what fits. We’ll write the WhatsApp message for you.</p>
					<div className="kinds" role="group" aria-label="Appliance">
						{(Object.keys(DATA) as Kind[]).map((k) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => { setKind(k); setProblem(Object.keys(DATA[k].list)[0]) }}>{DATA[k].label}</button>)}
					</div>
					<div className="chips" role="group" aria-label="Problem">
						{Object.keys(d.list).map((p) => <button key={p} type="button" className="chip" aria-pressed={p === problem} onClick={() => setProblem(p)}>{p}</button>)}
					</div>
				</div>
				<div style={{ flex: '1 1 320px', minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 26 }}>
					<div><p className="small muted" style={{ margin: '0 0 10px', fontWeight: 600 }}>Your message</p><p className="bubble" aria-live="polite">{message}</p></div>
					<div><p className="small muted" style={{ margin: 0, fontWeight: 600 }}>{priceLabel}</p><p className="price" style={{ margin: '2px 0 4px', fontSize: 'clamp(30px, 2.8vw, 38px)' }}>{price}</p><p className="small muted" style={{ margin: 0 }}>{priceNote}</p></div>
					<Btn href={wa(message)} big>Send on WhatsApp</Btn>
				</div>
			</div>
		</section>
	)
}
