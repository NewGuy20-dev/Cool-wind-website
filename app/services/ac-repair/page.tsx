import type { Metadata } from 'next'
import ProblemPicker from '@/components/site/ProblemPicker'
import { Brands, Btn, CallBtn, Cols, Crumb, H, JsonLd, PriceBox, PriceGrid, RoomHero, Section } from '@/components/site/ui'
import { generateServiceSchema } from '@/lib/schema-generator'
import { BUSINESS, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
	title: 'AC Repair & Installation Thiruvalla | Split AC Service Kerala - Cool Wind',
	description: 'Expert AC repair service in Thiruvalla & Pathanamthitta. Split AC, Window AC repair, gas charging, installation. Same-day service. Call +91-8547229991',
	alternates: { canonical: '/services/ac-repair' },
}

export default function ACRepairPage() {
	return (
		<>
			<JsonLd data={generateServiceSchema({ name: 'AC Repair & Installation Service Thiruvalla', description: 'AC repair and installation in Thiruvalla, Pathanamthitta and nearby towns: split and window AC, gas charging, leak repair, installation and yearly maintenance.', url: `${SITE_URL}/services/ac-repair`, provider: BUSINESS.name, areaServed: [...BUSINESS.towns], priceRange: '₹500-₹5000' })} />
			<RoomHero scene="near" crumb={<Crumb here="AC" />} title="AC repair and installation" lead="Split and window AC, all major brands. Fixed the same day in most cases, with a 6 month warranty on parts and labour." actions={<><Btn href="#problem" big>Tell us the problem</Btn><CallBtn kind="line" big className="wide" /></>} />
			<div style={{ height: 'clamp(28px, 5vw, 72px)' }} />
			<ProblemPicker kind="ac" />
			<Section>
				<H>What it usually costs</H>
				<PriceGrid>
					<PriceBox title="Basic service" price="₹500 to ₹1,500" items={['Cleaning and servicing', 'Filter cleaning', 'Basic troubleshooting', 'Performance check']} />
					<PriceBox dark title="Repair" price="₹1,000 to ₹5,000" items={['Gas charging', 'Compressor repair', 'PCB replacement', 'Leak detection and fix']} />
				</PriceGrid>
				<p className="muted" style={{ margin: '22px 0 0' }}>Prices change with the type of AC, the brand and the fault. We give you a quote before we start.</p>
			</Section>
			<Section style={{ paddingTop: 0 }}>
				<H>AC work we do</H>
				<Cols items={['Split AC repair and service', 'Window AC repair', 'Gas charging (R22, R410A, R32)', 'Gas leak detection and repair', 'New AC installation', 'Removal and reinstallation', 'Compressor replacement', 'PCB repair and replacement', 'Cooling coil cleaning', 'Yearly maintenance contracts', 'Preventive maintenance', 'Urgent repairs']} />
			</Section>
			<Brands title="Brands we service" names={['LG', 'Samsung', 'Daikin', 'Blue Star', 'Carrier', 'Voltas', 'Hitachi', 'Panasonic', 'Godrej', 'Whirlpool', 'O General', 'Mitsubishi', 'Lloyd', 'Haier']} />
		</>
	)
}
