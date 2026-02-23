// components/landing/UseCasesBenefits.tsx
import React from 'react';
import { Target, CookingPot, Apple, CalendarDays, Scale, Search } from 'lucide-react'; // Choose relevant icons

const benefits = [
	{
		icon: Target,
		title: 'Achieve Fitness Goals',
		description:
			'Effortlessly track macronutrients (protein, carbs, fat) to stay aligned with your workout and diet plans.',
		color: 'text-blue-400',
	},
	{
		icon: CookingPot,
		title: 'Understand Home Cooking',
		description:
			'Finally know the real nutritional value of your favorite homemade meals and recipes.',
		color: 'text-orange-400',
	},
	{
		icon: Apple, // Or HeartPulse
		title: 'Make Healthier Choices',
		description:
			'Compare different ingredients or meal variations to make informed decisions that support your health.',
		color: 'text-green-400',
	},
	{
		icon: Scale, // Or Utensils
		title: 'Precise Portion Control',
		description:
			'Get estimates based on standard serving sizes or specific quantities you input for better portion awareness.',
		color: 'text-violet-400',
	},
	{
		icon: CalendarDays,
		title: 'Simplify Meal Planning',
		description:
			'Plan weekly meals with nutritional targets in mind by quickly analyzing potential recipes.',
		color: 'text-red-400',
	},
	{
		icon: Search, // Or ShieldCheck
		title: 'Identify Key Nutrients',
		description:
			'Easily check estimated levels of important vitamins and minerals in your food.',
		color: 'text-cyan-400',
	},
];

export function UseCasesBenefits() {
	return (
		<section id="benefits" className="py-16 md:py-24 bg-gray-900 text-white">
			<div className="container mx-auto px-4">
				<div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
					<h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
						Unlock Nutritional Clarity
					</h2>
					<p className="text-lg text-gray-400">
						NutriNest empowers you to understand and take control of your diet in
						various ways.
					</p>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
					{benefits.map((benefit, index) => (
						<div
							key={index}
							className="p-6 bg-gray-800 rounded-lg border border-gray-700 flex flex-col items-start text-left shadow-md hover:border-cyan-500/50 transition-colors duration-300"
						>
							<benefit.icon className={`h-10 w-10 mb-4 ${benefit.color}`} />
							<h3 className="text-lg font-semibold mb-2 text-white">
								{benefit.title}
							</h3>
							<p className="text-gray-400 text-sm leading-relaxed flex-grow">
								{benefit.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
