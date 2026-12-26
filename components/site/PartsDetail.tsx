import ProblemPicker from './ProblemPicker'
import { Brands, Cols, H, Lines, Prices, Section } from './ui'

export default function PartsDetail({ parts, prices, delivery, brands, problem }: { parts: string[]; prices: [string, string][]; delivery: string[]; brands: string[]; problem: string }) {
	return (
		<>
			<Section><H>Parts we supply</H><Cols items={parts} /></Section>
			<Section className="ice">
				<div className="split">
					<div style={{ flex: '1 1 340px' }}><H>Usual prices</H><p style={{ margin: '20px 0 28px', fontSize: 19, color: '#2C4857' }}>The exact price depends on the brand and model.</p><Lines items={delivery} /></div>
					<Prices rows={prices} />
				</div>
			</Section>
			<div style={{ paddingBlock: 'clamp(60px, 7vw, 110px)' }}><ProblemPicker kind="part" problem={problem} /></div>
			<Brands title="Brands we stock parts for" names={brands} />
		</>
	)
}
