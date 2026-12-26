import type { Metadata } from 'next'
import PartsHero from '@/components/site/PartsHero'
import ProblemPicker from '@/components/site/ProblemPicker'
import { Btn, Crumb, H, Lines, Prices, Section } from '@/components/site/ui'

export const metadata: Metadata = {
	title: 'AC & Refrigerator Spare Parts Thiruvalla | Genuine Parts Kerala - Cool Wind',
	description: 'Genuine AC & refrigerator spare parts in Thiruvalla. All brands. Same-day delivery. Bulk orders. 6 month warranty. Call +91-8547229991',
	alternates: { canonical: '/services/spare-parts' },
}

export default function SparePartsPage() {
	return (
		<>
			<PartsHero crumb={<Crumb here="Spare parts" />} title="Genuine parts for AC units and fridges" lead="Same-day delivery in Thiruvalla and a 6 month warranty. We can fit the part for you too." />
			<Section>
				<H>Parts we supply</H>
				<div style={{ marginTop: 'clamp(32px, 4vw, 56px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(380px, 100%), 1fr))', gap: '56px clamp(32px, 5vw, 80px)' }}>
					<div><h3 className="h h-xs" style={{ marginBottom: 18 }}>For AC units</h3><Lines items={['Compressors, all tonnage', 'Cooling coils and condensers', 'PCB and control boards', 'Capacitors and relays', 'Thermostats and sensors', 'Remote controls', 'Filters and grilles', 'Fan motors and blowers', 'Gas charging kits', 'Copper tubes and fittings']} /><div style={{ marginTop: 26 }}><Btn href="/services/spare-parts/ac" kind="navy">AC parts and prices</Btn></div></div>
					<div><h3 className="h h-xs" style={{ marginBottom: 18 }}>For fridges</h3><Lines items={['Compressors, all types', 'Thermostats and temperature controllers', 'Door seals and gaskets', 'Defrost timers and heaters', 'PCB and control modules', 'Fan motors', 'Ice maker parts', 'Shelves and drawers', 'Water filters', 'Lights']} /><div style={{ marginTop: 26 }}><Btn href="/services/spare-parts/refrigerator" kind="navy">Fridge parts and prices</Btn></div></div>
				</div>
			</Section>
			<Section className="ice">
				<div className="split">
					<div style={{ flex: '1 1 340px' }}><H>Usual prices</H><p style={{ margin: '20px 0 0', fontSize: 19, color: '#2C4857' }}>The exact price depends on the brand and model. Service centres get a discount on bulk orders.</p></div>
					<Prices rows={[['Compressors', '₹3,000 to ₹12,000'], ['PCB boards', '₹1,500 to ₹5,000'], ['Thermostats', '₹500 to ₹2,000'], ['Door seals', '₹300 to ₹1,500']]} />
				</div>
			</Section>
			<div style={{ paddingBlock: 'clamp(60px, 7vw, 110px)' }}><ProblemPicker kind="part" /></div>
		</>
	)
}
