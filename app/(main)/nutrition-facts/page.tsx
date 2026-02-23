// pages/nutrition-facts.tsx (or your specific route file)

import { NutritionAnalyzer } from '@/components/nutrition-analyzer'; // Adjust path if needed
import { Info } from 'lucide-react'; // Import an icon for the disclaimer

export default async function NutritionFactsPage() {
	// Renamed for clarity
	return (
		// Add padding for better spacing on different screen sizes
		<div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-black text-white px-4 py-12 md:py-16">
			{/* Container to center content and limit width */}
			<div className="container mx-auto max-w-7xl space-y-12 md:space-y-16">
				{/* 1. Hero Section */}
				<section className="text-center">
					<h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
						<span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
							Unlock Your Meal&quot;s Nutrition
						</span>
					</h1>
					<p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
						Instantly analyze ingredients or full recipes. Understand calories, macros,
						and micronutrients with our AI-powered tool.
					</p>
				</section>

				{/* Optional: Divider (subtle visual separation) */}
				{/* <hr className="border-gray-700/50 max-w-sm mx-auto" /> */}

				{/* 2. Introductory Paragraph (Optional but helpful) */}
				<section className="max-w-4xl mx-auto text-center">
					<p className="text-gray-300 leading-relaxed">
						Knowledge is power, especially when it comes to your diet. Whether
						you&quot;re tracking macros, planning meals, or just curious, NutriNest
						provides quick nutritional estimations to help you make informed choices
						about the food you eat. Simply input your ingredients below!
					</p>
				</section>

				{/* 3. The Analyzer Component */}
				<section id="analyzer-section">
					{/* The main interactive component */}
					<NutritionAnalyzer />
				</section>

				{/* 4. Disclaimer Section */}
				<section className="mt-12 md:mt-16 text-center">
					<div className="flex items-center justify-center gap-2 text-xs text-gray-500 max-w-2xl mx-auto">
						<Info size={16} className="flex-shrink-0" />
						<span>
							Please note: All nutritional values are estimates calculated by AI based
							on standard public databases (e.g., USDA). They are intended for
							informational purposes only and may not be perfectly accurate for all
							specific items or preparations. Always consult with a qualified
							nutritionist or healthcare provider for personalized dietary advice.
						</span>
					</div>
				</section>
			</div>
		</div>
	);
}
