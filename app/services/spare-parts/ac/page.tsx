import type { Metadata } from 'next'
import PartsDetail from '@/components/site/PartsDetail'
import PartsHero from '@/components/site/PartsHero'
import { Crumb } from '@/components/site/ui'

export const metadata: Metadata = {
	title: 'AC Spare Parts Thiruvalla | Genuine Air Conditioner Parts Kerala',
	description: 'Genuine AC spare parts for all brands in Thiruvalla Kerala. Compressors, PCB boards, capacitors, coils, filters. Same-day delivery. Call +91-8547229991',
	alternates: { canonical: '/services/spare-parts/ac' },
}

export default function ACSparePartsPage() {
	return (
		<>
			<PartsHero crumb={<Crumb here="AC parts" trail={['Spare parts', '/services/spare-parts']} />} title="AC spare parts" lead="Genuine parts for every major brand, with a 6 month warranty. Fitted by us, or supplied to you." />
			<PartsDetail
				problem="AC part"
				parts={['Compressors, all tonnage', 'Cooling coils and condensers', 'PCB and control boards', 'Capacitors and relays', 'Thermostats and sensors', 'Remote controls', 'Filters and grilles', 'Fan motors and blowers', 'Gas charging kits', 'Copper tubes and fittings', 'Drain pumps', 'Indoor and outdoor units']}
				prices={[['Compressors', '₹3,000 to ₹12,000'], ['PCB boards', '₹1,500 to ₹5,000'], ['Capacitors', '₹200 to ₹800'], ['Cooling coils', '₹2,000 to ₹6,000']]}
				delivery={['Thiruvalla: same-day delivery', 'Pathanamthitta: next-day delivery', '6 month warranty on all parts', 'Discounts on bulk orders']}
				brands={['LG', 'Samsung', 'Daikin', 'Blue Star', 'Carrier', 'Voltas', 'Hitachi', 'Panasonic', 'Godrej', 'Whirlpool', 'O General', 'Mitsubishi', 'Lloyd', 'Haier']}
			/>
		</>
	)
}
