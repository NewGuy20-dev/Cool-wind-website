'use client'

import type { MouseEvent, ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import CookieConsent from '@/components/CookieConsent'
import SiteFooter from '@/components/site/SiteFooter'
import SiteHeader from '@/components/site/SiteHeader'
import { analytics } from '@/lib/analytics'

export default function ConditionalLayout({ children }: { children: ReactNode }) {
	const pathname = usePathname() || '/'
	// The admin dashboard has its own layout and styles.
	if (pathname.startsWith('/dashboard-wind-ops')) return <>{children}</>

	const track = (e: MouseEvent) => {
		const href = (e.target as HTMLElement).closest?.('a')?.getAttribute('href') || ''
		if (href.startsWith('tel:')) analytics.phoneCallClick(pathname)
		if (href.startsWith('https://wa.me/')) analytics.whatsappClick(pathname)
	}
	return (
		<div className="cw" onClickCapture={track}>
			<a className="skip" href="#main">Skip to the page</a>
			<SiteHeader />
			<main id="main">{children}</main>
			<SiteFooter />
			{process.env.NEXT_PUBLIC_GA_ID ? <CookieConsent /> : null}
		</div>
	)
}
