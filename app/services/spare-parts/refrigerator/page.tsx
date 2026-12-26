import type { Metadata } from 'next'
import FridgeHero from '@/components/site/FridgeHero'
import PartsDetail from '@/components/site/PartsDetail'
import { Btn, CallBtn, Crumb } from '@/components/site/ui'

export const metadata: Metadata = {
	title: 'Refrigerator Spare Parts Kerala | Original Fridge Parts with Warranty',
	description: 'Original refrigerator spare parts with warranty in Kerala. Compressors, thermostats, door seals, PCB boards for all brands. Same-day delivery in Thiruvalla. Call +91-8547229991',
	alternates: { canonical: '/services/spare-parts/refrigerator' },
}

export default function RefrigeratorSparePartsPage() {
	return (
		<>
			<FridgeHero crumb={<Crumb here="Fridge parts" trail={['Spare parts', '/services/spare-parts']} />} title="Fridge spare parts" lead="Original parts for every major brand, with a 6 month warranty. Fitted by us, or supplied to you." actions={<><Btn href="#problem" big>Ask for a part</Btn><CallBtn kind="line" big className="wide" /></>} />
			<PartsDetail
				problem="Fridge part"
				parts={['Compressors, all types and brands', 'Thermostats and temperature controllers', 'Door seals and gaskets', 'Defrost timers and heaters', 'PCB and control modules', 'Fan motors and blowers', 'Ice maker parts', 'Shelves and drawers', 'Water filters and dispensers', 'Lights', 'Evaporator coils', 'Condenser units']}
				prices={[['Compressors', '₹4,000 to ₹15,000'], ['Thermostats', '₹500 to ₹2,000'], ['Door seals', '₹300 to ₹1,500'], ['PCB boards', '₹1,500 to ₹5,000']]}
				delivery={['Thiruvalla: same-day delivery', 'Rest of Kerala: 1 to 2 days', '6 month warranty on all parts', 'Fitting available if you need it']}
				brands={['Whirlpool', 'LG', 'Samsung', 'Godrej', 'Haier', 'Bosch', 'IFB', 'Electrolux', 'Voltas', 'Panasonic', 'Hitachi', 'Sharp', 'Videocon', 'Kelvinator']}
			/>
		</>
	)
}
