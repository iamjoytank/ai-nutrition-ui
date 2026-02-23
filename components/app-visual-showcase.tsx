// components/landing/VisualShowcase.tsx
import React from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { NutritionTable } from './nutrition-table';
import { NutritionChart } from './nutrition-chart';
import { NutritionFacts } from './nutrition-facts';

// --- Mock Data and Components (Replace with your actual ones) ---
const mockNutritionData = {
	calories: 1774,
	totalFat: 18.3,
	saturatedFat: 2,
	transFat: 0,
	cholesterol: 0,
	sodium: 70,
	totalCarbohydrate: 333.2,
	dietaryFiber: 34.6,
	totalSugars: 30.3,
	protein: 71,
	vitaminD: 0,
	calcium: 179.1,
	iron: 13.8,
	potassium: 2203.2,
	items: [
		{ qty: 1, unit: 'cup', food: 'rice', calories: 702, weight: '195 g' },
		{ qty: 10, unit: 'ounce', food: 'chickpeas', calories: 1071.6, weight: '283.5 g' },
	],
};

function PlaceholderNutritionFacts() {
	// Replace with your actual NutritionFacts component
	return (
		// <div className="p-6 border border-dashed border-gray-600 rounded-lg bg-gray-800 text-gray-400 min-h-[300px] flex items-center justify-center">
			<NutritionFacts data={mockNutritionData} />
		// </div>
	);
}
function PlaceholderNutritionTable() {
	// Replace with your actual NutritionTable component
	return (
		// <div className="border border-dashed border-gray-600 rounded-lg bg-gray-900 text-gray-400 min-h-[300px] flex items-center justify-center">
		<NutritionTable items={mockNutritionData.items} />
		// </div>
	);
}
function PlaceholderNutritionChart() {
	// Replace with your actual NutritionChart component
	return (
		// <div className="p-6 border border-dashed border-gray-600 rounded-lg bg-gray-800 text-gray-400 min-h-[300px] flex items-center justify-center">
		<NutritionChart data={mockNutritionData} />
		// </div>
	);
}
// --- End Mock ---

export function VisualShowcase() {
	return (
		<section id="showcase" className="py-16 md:py-24 bg-black text-white">
			<div className="container mx-auto px-4">
				<div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
					<h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
						See Your Results Clearly
					</h2>
					<p className="text-lg text-gray-400">
						Visualize your nutritional data in multiple informative formats.
					</p>
				</div>

				<Tabs.Root defaultValue="panel" className="max-w-4xl mx-auto">
					<Tabs.List
						className="flex justify-center space-x-1 md:space-x-2 bg-gray-700 rounded-lg p-1 mb-8 shadow-inner"
						aria-label="View analysis results"
					>
						<Tabs.Trigger
							value="panel"
							className="px-4 py-2 md:px-6 md:py-2.5 text-sm md:text-base font-medium rounded-md text-gray-300 hover:bg-gray-600/50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-500 data-[state=active]:text-white data-[state=active]:shadow-md focus:relative focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200"
						>
							Nutrition Panel
						</Tabs.Trigger>
						<Tabs.Trigger
							value="table"
							className="px-4 py-2 md:px-6 md:py-2.5 text-sm md:text-base font-medium rounded-md text-gray-300 hover:bg-gray-600/50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-500 data-[state=active]:text-white data-[state=active]:shadow-md focus:relative focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200"
						>
							Ingredients Table
						</Tabs.Trigger>
						<Tabs.Trigger
							value="chart"
							className="px-4 py-2 md:px-6 md:py-2.5 text-sm md:text-base font-medium rounded-md text-gray-300 hover:bg-gray-600/50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-500 data-[state=active]:text-white data-[state=active]:shadow-md focus:relative focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200"
						>
							Nutrition Chart
						</Tabs.Trigger>
					</Tabs.List>

					<Tabs.Content value="panel" className="outline-none focus:ring-0">
						{/* Replace with your actual component and pass mock data */}
						{/* <NutritionFacts data={mockNutritionData} /> */}
						<PlaceholderNutritionFacts />
					</Tabs.Content>
					<Tabs.Content value="table" className="outline-none focus:ring-0">
						{/* Replace with your actual component and pass mock data */}
						{/* <NutritionTable items={mockNutritionData.items} /> */}
						<PlaceholderNutritionTable />
					</Tabs.Content>
					<Tabs.Content value="chart" className="outline-none focus:ring-0">
						{/* Replace with your actual component and pass mock data */}
						{/* <NutritionChart data={mockNutritionData} /> */}
						<PlaceholderNutritionChart />
					</Tabs.Content>
				</Tabs.Root>
			</div>
		</section>
	);
}
