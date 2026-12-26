'use client'

import { useEffect, useState } from 'react'

export default function CookieConsent() {
	const [visible, setVisible] = useState(false)
	useEffect(() => {
		try { if (!localStorage.getItem('cookie-consent')) setVisible(true) } catch { /* storage is blocked */ }
	}, [])
	if (!visible) return null
	return (
		<div className="cookies" role="region" aria-label="Cookies">
			<p style={{ margin: 0 }}>We use cookies to see how the site is used. By using it, you agree.</p>
			<button type="button" className="btn btn-navy" onClick={() => { try { localStorage.setItem('cookie-consent', '1') } catch { /* storage is blocked */ } setVisible(false) }}>OK</button>
		</div>
	)
}
