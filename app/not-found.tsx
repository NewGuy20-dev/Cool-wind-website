import type { Metadata } from 'next'
import { Btn, RoomHero } from '@/components/site/ui'

export const metadata: Metadata = { title: 'Page not found | Cool Wind Services', robots: { index: false } }

export default function NotFound() {
	return <RoomHero scene="hot" title="There’s no page here" lead="The link may be old or mistyped. Let’s get you somewhere cooler." actions={<><Btn href="/" big>Go to the homepage</Btn><Btn href="/services" kind="line" big>See our services</Btn></>} />
}
