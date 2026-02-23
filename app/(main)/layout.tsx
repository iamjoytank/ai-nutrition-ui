import AppHeader from '@/components/app-header';
import { auth } from '../(auth)/auth';
import FooterSection from '@/components/app-footer';

export default async function MainLayout({ children }: { children: React.ReactNode }) {
	
	const [session] = await Promise.all([auth()]);
	return (
		<>
			<div className="min-h-screen bg-black text-white">
				{/* Navigation */}
				<AppHeader session={session} />

				<main className="relative min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white pt-16">
					{children}
				</main>

				<FooterSection />
			</div>
		</>
	);
}
