'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { BUSINESS, TEL } from '@/lib/site'
import { Logo } from './ui'

const NAV: [string, string][] = [['/services', 'Services'], ['/portfolio', 'Our work'], ['/testimonials', 'Reviews'], ['/about', 'About'], ['/contact', 'Contact']]
/** Pages without a full-width photo hero get a solid header. Every other page, including "not found", gets a clear one. */
const SOLID = ['/portfolio', '/testimonials', '/testimonials/add', '/about', '/contact', '/services/refrigerator-repair', '/services/spare-parts', '/services/spare-parts/ac', '/services/spare-parts/refrigerator']

export default function SiteHeader() {
	const path = usePathname() || '/'
	const [open, setOpen] = useState(false)
	useEffect(() => setOpen(false), [path])
	const links = NAV.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? 'page' : path.startsWith(href + '/') ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</Link>)
	return (
		<header className={`site-header ${SOLID.includes(path) ? '' : 'over dark'} ${open ? 'open' : ''}`}>
			<div className="bar">
				<Link href="/" className="brand" aria-label="Cool Wind home"><Logo />Cool Wind</Link>
				<nav className="links" aria-label="Main">{links}</nav>
				<a className="btn call" href={TEL}>Call {BUSINESS.phoneDisplay}</a>
				<button type="button" className="btn toggle" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
			</div>
			<nav className="drop" id="site-menu" aria-label="Main">{links}</nav>
		</header>
	)
}
