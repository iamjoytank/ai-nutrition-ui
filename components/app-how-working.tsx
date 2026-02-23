// components/landing/HowItWorks.tsx
import React from 'react';
import { Type, Zap, BarChart3 } from 'lucide-react'; // Or ClipboardPaste, Play, Sparkles etc.

const steps = [
	{
		id: 1,
		icon: Type,
		title: 'Input Ingredients',
		description:
			"Type or paste your ingredients list, one item per line, just like you'd write it down.",
	},
	{
		id: 2,
		icon: Zap, // Represents speed/action
		title: 'Click Analyze',
		description: 'Hit the "Analyze Nutrition" button and let our AI work its magic.',
	},
	{
		id: 3,
		icon: BarChart3, // Represents results/data
		title: 'Get Instant Results',
		description:
			'View a detailed nutritional breakdown, including totals, item specifics, and visual charts.',
	},
];

export function HowItWorks() {
	return (
		<section id="how-it-works" className="py-16 md:py-24 bg-black-900 text-white">
			<div className="container mx-auto px-4">
				<div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
					<h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
						How BioFork Works
					</h2>
					<p className="text-lg text-gray-400">
						Getting detailed nutrition insights is as easy as 1-2-3.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
					{steps.map((step) => (
						<div
							key={step.id}
							className="flex flex-col items-center text-center p-6 transition-transform duration-300 hover:scale-105"
						>
							<div className="relative mb-4">
								<span className="absolute -top-6 -left-6 flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-white font-bold text-xl shadow-md">
									{step.id}
								</span>
								<step.icon className="h-16 w-16 text-cyan-400" />
							</div>
							<h3 className="text-xl font-semibold mb-2 text-white">{step.title}</h3>
							<p className="text-gray-400 text-sm leading-relaxed">
								{step.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
