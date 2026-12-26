import type { Metadata } from 'next'
import FridgeHero from '@/components/site/FridgeHero'
import ProblemPicker from '@/components/site/ProblemPicker'
import { Brands, Btn, CallBtn, Cols, Crumb, H, JsonLd, PriceBox, PriceGrid, Section } from '@/components/site/ui'
import { generateServiceSchema } from '@/lib/schema-generator'
import { BUSINESS, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
	title: 'Refrigerator Repair Service Kerala | Fridge Repair Thiruvalla - Cool Wind',
	description: 'Expert refrigerator repair in Thiruvalla & Kerala. All brands serviced. Compressor repair, cooling issues, door seal replacement. Call +91-8547229991',
	alternates: { canonical: '/services/refrigerator-repair' },
}

export default function RefrigeratorRepairPage() {
	return (
		<>
			<JsonLd data={generateServiceSchema({ name: 'Refrigerator Repair Service Kerala', description: 'Fridge repair in Thiruvalla, Pathanamthitta and nearby towns: cooling faults, compressors, door seals, ice makers, thermostats and maintenance.', url: `${SITE_URL}/services/refrigerator-repair`, provider: BUSINESS.name, areaServed: [...BUSINESS.towns], priceRange: '₹600-₹8000' })} />
			<FridgeHero crumb={<Crumb here="Fridge" />} title="Fridge repair before the food goes off" lead="All major brands and models. Same-day service in most cases, with a 6 month warranty on parts and labour." actions={<><Btn href="#problem" big>Tell us the problem</Btn><CallBtn kind="line" big className="wide" /></>} />
			<div style={{ marginTop: 'clamp(-96px, -6vw, -56px)', position: 'relative' }}><ProblemPicker kind="fridge" /></div>
			<Section>
				<H>What it usually costs</H>
				<PriceGrid>
					<PriceBox title="Basic repair" price="₹600 to ₹2,000" items={['Cooling fault diagnosis', 'Thermostat repair', 'Door seal replacement', 'Minor repairs']} />
					<PriceBox dark title="Major repair" price="₹2,500 to ₹8,000" items={['Compressor replacement', 'Gas charging', 'PCB replacement', 'Complete overhaul']} />
				</PriceGrid>
				<p className="muted" style={{ margin: '22px 0 0' }}>Prices change with the type of fridge, the brand and the fault. We give you a quote before we start.</p>
			</Section>
			<Section style={{ paddingTop: 0 }}>
				<H>Fridge work we do</H>
				<Cols items={['Not cooling, or cooling poorly', 'Water leaks', 'Compressor repair and replacement', 'Door seal replacement', 'Ice maker repair', 'Thermostat calibration', 'Defrost system repair', 'Temperature control faults', 'Strange noises', 'Gas charging and leaks', 'PCB and control panel repair', 'Preventive maintenance']} />
			</Section>
			<Brands title="Brands we service" names={['Whirlpool', 'LG', 'Samsung', 'Godrej', 'Haier', 'Bosch', 'IFB', 'Electrolux', 'Voltas', 'Panasonic', 'Hitachi', 'Sharp', 'Videocon', 'Kelvinator']} />
		</>
	)
}
