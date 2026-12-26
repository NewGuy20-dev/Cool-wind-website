/* eslint-disable @next/next/no-img-element -- the renders are already sized and compressed WebP files */
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { BUSINESS, TEL } from '@/lib/site'

export function Btn({ href, kind = 'yellow', big, className = '', children }: { href: string; kind?: 'yellow' | 'navy' | 'line'; big?: boolean; className?: string; children: ReactNode }) {
	const cls = `btn btn-${kind}${big ? ' btn-big' : ''} ${className}`.trim()
	if (href.startsWith('https:')) return <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
	if (href.startsWith('/')) return <Link className={cls} href={href}>{children}</Link>
	return <a className={cls} href={href}>{children}</a>
}
export const CallBtn = (p: { kind?: 'yellow' | 'navy' | 'line'; big?: boolean; className?: string }) => <Btn href={TEL} {...p}>Call {BUSINESS.phoneDisplay}</Btn>

export function H({ as: Tag = 'h2', size = 'm', style, children }: { as?: 'h1' | 'h2' | 'h3'; size?: 'xl' | 'l' | 'm' | 's' | 'xs'; style?: CSSProperties; children: ReactNode }) {
	return <Tag className={`h h-${size}`} style={style}>{children}</Tag>
}
export function Section({ children, className = '', id, style }: { children: ReactNode; className?: string; id?: string; style?: CSSProperties }) {
	return <section id={id} className={`section ${className}`} style={style}><div className="wrap">{children}</div></section>
}
export const Crumb = ({ here, trail }: { here: string; trail?: [string, string] }) => (
	<p className="crumb"><Link href="/services">Services</Link><span aria-hidden="true">/</span>{trail && <><Link href={trail[1]}>{trail[0]}</Link><span aria-hidden="true">/</span></>}{here}</p>
)

export function Logo({ size = 38, blue = '#4BAAD0', green = '#CFCC3B' }: { size?: number; blue?: string; green?: string }) {
	return (
		<svg width={size} height={size} viewBox="-84 -84 168 168" aria-hidden="true">
			{[0, 90, 180, 270].map((r, i) => <path key={r} transform={`rotate(${r})`} d="M42 -62C20 -82 -12 -80 -28 -66C-46 -50 -48 -16 -24 10C-30 -14 -28 -32 -16 -46C-2 -60 20 -62 42 -62Z" fill={i % 2 ? green : blue} />)}
		</svg>
	)
}

const STAR = 'M12 2.2l3 6.3 6.9.9-5 4.8 1.2 6.9L12 17.8l-6.1 3.3 1.2-6.9-5-4.8 6.9-.9z'
export function Stars({ value, size = 20 }: { value: number; size?: number }) {
	return (
		<span className="stars" role="img" aria-label={`${value} out of 5 stars`}>
			{[1, 2, 3, 4, 5].map((n) => {
				const half = value >= n - 0.5 && value < n
				return (
					<svg key={n} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
						<path d={STAR} fill={value >= n ? '#0A2A3B' : 'none'} stroke="#0A2A3B" strokeWidth="1.4" />
						{half && <path d={STAR} fill="#0A2A3B" style={{ clipPath: 'inset(0 50% 0 0)' }} />}
					</svg>
				)
			})}
		</span>
	)
}
export function Quote({ quote, name, rating, size }: { quote: string; name: string; rating: number; size: string }) {
	return <figure className="quote"><blockquote style={{ fontSize: size }}>“{quote}”</blockquote><figcaption><Stars value={rating} />{name}</figcaption></figure>
}

export function Facts() {
	return (
		<ul className="facts">
			<li><b>1,000+</b>customers</li>
			<li><b>15+</b>years in Thiruvalla</li>
			<li><b>100%</b>genuine parts</li>
			<li><b>6 months</b>warranty, parts and labour</li>
		</ul>
	)
}

/** Full-width living-room hero. "wipe" shows the hot room on the left and the cool one on the right. */
export function RoomHero({ title, lead, scene, actions, crumb }: { title: string; lead: string; scene: 'hot' | 'cool' | 'near' | 'wipe'; actions: ReactNode; crumb?: ReactNode }) {
	const img = (k: 'hot' | 'cool', alt: string) => <img src={`/img/room_${k}.webp`} alt={alt} width={1840} height={1035} fetchPriority="high" />
	return (
		<section className="room short dark">
			{(scene === 'hot' || scene === 'wipe') && <div className="layer hot">{img('hot', scene === 'hot' ? 'A hot living room with the AC switched off' : '')}</div>}
			{scene !== 'hot' && <div className={`layer cool ${scene === 'cool' ? '' : scene}`}>{img('cool', 'A cool living room with a split AC running')}</div>}
			<div className="shade" />
			<div className={`copy ${scene === 'near' ? 'near-copy' : ''}`}>
				<div className="rise" style={{ maxWidth: 660 }}>
					{crumb}
					<h1 className="h" style={{ fontSize: 'clamp(44px, 6vw, 92px)', lineHeight: 0.97, letterSpacing: '-0.04em' }}>{title}</h1>
					<p className="lead">{lead}</p>
					<div className="actions">{actions}</div>
				</div>
			</div>
		</section>
	)
}

export function PriceBox({ title, price, items, dark }: { title: string; price: string; items: string[]; dark?: boolean }) {
	return (
		<div className={`panel panel-pad ${dark ? 'navy' : 'ice'}`}>
			<h3 style={{ margin: 0, fontSize: 19, fontWeight: 650 }}>{title}</h3>
			<p className="h" style={{ margin: '10px 0 26px', fontSize: 'clamp(34px, 3.7vw, 54px)' }}>{price}</p>
			<ul className="lines">{items.map((i) => <li key={i} style={{ borderColor: dark ? 'rgba(255,255,255,.2)' : '#B9CFDA', color: dark ? '#C3DAE4' : '#2C4857' }}>{i}</li>)}</ul>
		</div>
	)
}
export const PriceGrid = ({ children }: { children: ReactNode }) => <div style={{ marginTop: 'clamp(32px, 4vw, 52px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(380px, 100%), 1fr))', gap: 20 }}>{children}</div>
export const Cols = ({ items }: { items: string[] }) => <ul className="lines cols">{items.map((i) => <li key={i}>{i}</li>)}</ul>
export const Lines = ({ items }: { items: string[] }) => <ul className="lines" style={{ fontWeight: 500 }}>{items.map((i) => <li key={i}>{i}</li>)}</ul>
export const Prices = ({ rows }: { rows: [string, string][] }) => <dl className="prices" style={{ flex: '1.3 1 420px' }}>{rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
export function Brands({ title, names }: { title: string; names: string[] }) {
	return <section className="ice" style={{ paddingBlock: 'clamp(64px, 7.5vw, 108px)' }}><div className="wrap"><H size="s">{title}</H><p className="brands">{names.join(', ')} and more.</p></div></section>
}

/** Town positions are true to scale: 11 units per kilometre from Thiruvalla. */
const TOWNS: [string, number, number, 'start' | 'middle' | 'end', number, number][] = [
	['Kottayam', -63, -253, 'start', 16, 6], ['Mallappally', 99, -77, 'start', 16, 6], ['Ranni', 256, -4, 'middle', 0, -18], ['Kozhencherry', 159, 58, 'start', 16, 6],
	['Chengannur', 45, 79, 'end', -16, 6], ['Pathanamthitta', 257, 144, 'middle', 0, 34], ['Adoor', 195, 281, 'start', 16, 6],
]
export function Towns() {
	return (
		<Section>
			<div className="split" style={{ alignItems: 'center' }}>
				<div style={{ flex: '1 1 380px' }}>
					<H>We come to you</H>
					<p className="lead" style={{ margin: '22px 0 30px', maxWidth: '27em' }}>We’re based in Thiruvalla and cover the towns around it, from Kottayam down to Adoor. Not on the map? Call and ask.</p>
					<CallBtn kind="navy" />
				</div>
				<div className="panel ice" style={{ flex: '1.25 1 min(440px, 100%)' }}>
					<svg className="map" viewBox="-270 -330 680 700" role="img" aria-label="Map of the towns we cover, all within about 32 km of Thiruvalla" style={{ display: 'block', width: '100%', height: 'auto' }}>
						<circle r="341" fill="#D3E6EE" /><circle r="220" fill="#BFDDE9" /><circle r="110" fill="#A5D0E1" />
						{[10, 20, 30].map((km) => <g key={km}><circle r={km * 11} fill="none" stroke="#8DB4C4" strokeWidth="1.5" /><text className="ring" x="0" y={24 - km * 11} textAnchor="middle">{km} km</text></g>)}
						{TOWNS.map(([n, x, y, anchor, dx, dy]) => <g key={n}><circle cx={x} cy={y} r="7" fill="#0A2A3B" /><text className="town" x={x + dx} y={y + dy} textAnchor={anchor}>{n}</text></g>)}
						<circle r="17" fill="#E9E75C" stroke="#0A2A3B" strokeWidth="6" /><text className="home" x="-28" y="8" textAnchor="end">Thiruvalla</text>
					</svg>
				</div>
			</div>
		</Section>
	)
}

const LAYERS: [string, string, number, number, number, number, number][] = [
	['shell', 'Casing', 32.23, 14.27, 8.5, 67.5, 26], ['coil', 'Condenser coil', 16.75, 7.41, 25, 70, 26], ['comp', 'Compressor', 6.64, 2.94, 48.2, 65, 26],
	['motor', 'Fan motor', -10.74, -4.76, 57, 77.5, 26], ['fan', 'Fan blades', -20.23, -8.95, 68.5, 81.5, 26], ['front', 'Front panel', -30.65, -13.57, 87.5, 87.5, 18],
]
export const PartLabels = () => <>{LAYERS.map(([k, name, , , x, y, h]) => <div key={k} className="part-label" style={{ left: `${x}%`, top: `${y}%` }}><i aria-hidden="true" style={{ height: h }} />{name}</div>)}</>
export function PartsView() {
	return (
		<div style={{ overflow: 'clip' }}>
			<div className="parts-view" role="img" aria-label="An AC outdoor unit taken apart: casing, condenser coil, compressor, fan motor, fan blades and front panel">
				{LAYERS.map(([k, , dx, dy]) => <img key={k} src={`/img/ex_${k}.webp`} alt="" style={{ '--dx': `${dx}%`, '--dy': `${dy}%` } as CSSProperties} />)}
				<PartLabels />
			</div>
		</div>
	)
}
export const JsonLd = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
