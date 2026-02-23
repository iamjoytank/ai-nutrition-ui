'use client';

import { motion } from 'framer-motion';
import {
	Braces,
	ClipboardList,
	CreditCard,
	Database,
	Filter,
	LineChart,
	Lock,
	MessageSquareText,
	Scale,
	ScanLine,
	ScanText,
	Table,
} from 'lucide-react';

export default function AppFeature() {
const features = [
	{
		label: 'Full Recipe Nutrition Analysis',
		// Keep Cyan for this one
		icon: <ClipboardList className="mb-4 h-12 w-12 text-cyan-400" />,
		description: `Simply type or paste your recipe's ingredients, and NutriNest provides a comprehensive nutritional breakdown, including total calories, macronutrients (fat, carbs, protein), and key micronutrients (vitamins, minerals)`,
	},
	{
		label: 'Smart Ingredient Parsing',
		// Keep Green for this one
		icon: <ScanText className="mb-4 h-12 w-12 text-green-400" />,
		description: `NutriNest intelligently reads your ingredient list, automatically recognizing quantities (like "1", "1/2"), units (like "cup", "oz", "g"), and food items (like "chicken breast", "spinach")`, // Added closing parenthesis
	},
	{
		label: 'Detailed Itemized Breakdown',
		// Change to Orange
		icon: <Table className="mb-4 h-12 w-12 text-orange-400" />,
		description:
			'See exactly how each ingredient contributes to the overall nutrition. The analysis includes estimated calories and weight for every item parsed from your input',
	},
	{
		label: 'Data-Driven Estimates',
		// Change to Blue
		icon: <Database className="mb-4 h-12 w-12 text-blue-400" />,
		description:
			'Get reliable nutritional estimations powered by AI referencing extensive public food databases (like the USDA FoodData Central) for accuracy.',
	},
	{
		label: 'Structured Nutrition Output',
		// Change to Red
		icon: <Braces className="mb-4 h-12 w-12 text-red-400" />,
		description: `Results are delivered in a clean, organized format (JSON), making it easy to display clear nutrition facts panels, charts, or tables on the website`,
	},
	{
		label: 'Flexible Natural Language Input',
		// Change to Violet/Purple (kept similar to original request)
		icon: <MessageSquareText className="mb-4 h-12 w-12 text-violet-400" />,
		description: `No need for rigid formatting! Enter your ingredients just as you'd write them down, making analysis quick and intuitive`,
	},
];
	return (
		<section id="features" className="relative z-10 border-t border-white/10 bg-black py-24">
			<div className="container-fluid px-4">
				<div className="mb-16 text-center">
					<h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
						Nutrition Wizard
					</h2>
					<p className="mt-4 text-gray-400">
						Best for personal diet management and Food Service Professionals
					</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{features.map((element) => (
						<motion.div
							key={element.label}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5 }}
							viewport={{ once: true }}
							className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-cyan-400/50"
						>
							{element.icon}
							<h3 className="mb-2 text-xl font-bold">{element.label}</h3>
							<p className="text-gray-400">{element.description}</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
