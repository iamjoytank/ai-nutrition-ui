import AppFeature from '@/components/app-features';
import { HowItWorks } from '@/components/app-how-working';
import { UseCasesBenefits } from '@/components/app-use-cases-benefits';
import { VisualShowcase } from '@/components/app-visual-showcase';
import { BannerCarousel } from '@/components/banner-carousel';

export default async function Home() {
	return (
		<>
			<BannerCarousel />

			<AppFeature />

			<HowItWorks />

			<VisualShowcase />

			<UseCasesBenefits />
		</>
	);
}
