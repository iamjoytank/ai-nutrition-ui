'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { NutritionFacts } from './nutrition-facts';
import { NutritionChart } from './nutrition-chart';
import { NutritionTable } from './nutrition-table';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useChat } from '@ai-sdk/react';
import { toast } from 'sonner';
import { DEFAULT_CHAT_MODEL } from '@/lib/ai/models';

// Mock data for demonstration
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

export function NutritionAnalyzer() {
	const [ingredients, setIngredients] = useState('1 cup rice\n10 oz chickpeas');
	const [nutritionData, setNutritionData] = useState<any>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState('');
	const [userInput, setUserInput] = useState('1 cup rice\n10 oz chickpeas');

	const { status, append } = useChat({
		body: { selectedChatModel: DEFAULT_CHAT_MODEL },
		experimental_throttle: 50,
		sendExtraMessageFields: true,
		onFinish: (message, { usage, finishReason }) => {
			console.log('Finished streaming message content:', message.content); // Log the raw content first

			try {
				if (message.role === 'assistant') {
					// *** THIS IS THE CRUCIAL PART ***
					// Basic cleanup: Remove markdown fences (```json ... ```) and trim whitespace
					const jsonContent = message.content
						.replace(/```json\n?/g, '') // Remove opening fence ```json with optional newline
						.replace(/\n?```/g, '') // Remove closing fence ``` with optional preceding newline
						.trim(); // Remove leading/trailing whitespace

					console.log('Content after cleanup:', jsonContent); // Log content after trying to clean it

					if (!jsonContent.startsWith('{') || !jsonContent.endsWith('}')) {
						throw new Error('Cleaned content does not appear to be a JSON object.');
					}

					if (!jsonContent) {
						throw new Error('AI response content is empty after cleanup.');
					}

					const parsedData: any = JSON.parse(jsonContent); // Parse the *cleaned* content

					// Basic validation (you might want more robust validation)
					if (
						typeof parsedData.calories !== 'number' ||
						!Array.isArray(parsedData.items)
					) {
						throw new Error(
							'Parsed data is missing required fields (calories or items).'
						);
					}

					setNutritionData(parsedData);
					setError(''); // Clear previous UI errors
					toast.success('Nutrition analysis complete!');
				}
			} catch (err: any) {
				console.error('Failed to parse AI response:', err);
				// Log the *original* content if parsing fails, essential for debugging!
				console.error('Raw AI Response Content that failed parsing:', message.content);
				// Also log the content *after* the cleanup attempt
				setError(`Failed to process nutrition data. Error: ${err.message}`);
				setNutritionData(null); // Clear potentially bad data
				toast.error('Could not understand the format of the nutrition data.');
			}

			setIsLoading(false)
		},
		onError: () => {
			toast.error('An error occurred, please try again!');
		},
		onResponse: (response) => {
			console.log('Received HTTP response from server:', response);
		},
	});

	const handleAnalyze = () => {
		setIsLoading(true);
		setError('');

		// Simulate API call with timeout
		setTimeout(() => {
			try {
				if (!ingredients.trim()) {
					throw new Error('Please enter at least one ingredient');
				}

				// In a real app, this would be an API call to a nutrition database
				setNutritionData(mockNutritionData);
				setIsLoading(false);
			} catch (err: any) {
				setError(err.message || 'Failed to analyze ingredients');
				setIsLoading(false);
			}
		}, 1000);
	};

	const handleClear = () => {
		setIngredients('');
		setNutritionData(null);
		setError('');
		setIsLoading(false);
	};

	useEffect(() => {}, []);

	// Function to handle the "Analyze Nutrition" button click
	const handleAnalyzeClick = () => {
		const currentInput = userInput.trim(); // Get the current input and trim whitespace
		setIsLoading(true);
		if (!currentInput) {
			setError('Please enter at least one ingredient.');
			return;
		}

		setError(''); // Clear previous errors
		setNutritionData(null); // Clear previous results before new analysis

		// Construct the detailed prompt FORCING JSON output
		// matching the NutritionData interface structure.
		const prompt = `
You are NutriNest, a specialized AI assistant for nutritional analysis.
Analyze the following ingredients based on public nutrition databases (like USDA):

"${currentInput}"

**Task**: Estimate the total nutritional content and the breakdown per ingredient. Return the result **ONLY** as a single, valid JSON object adhering strictly to the structure below.
Do **NOT** include *any* text, explanations, apologies, or markdown formatting (like \`\`\`json) before or after the JSON object.

**Required JSON Structure:**
{
  "calories": number, // Total estimated calories (kcal)
  "totalFat": number, // Total fat in grams (g)
  "saturatedFat": number, // Saturated fat in grams (g)
  "transFat": number, // Trans fat in grams (g)
  "cholesterol": number, // Cholesterol in milligrams (mg)
  "sodium": number, // Sodium in milligrams (mg)
  "totalCarbohydrate": number, // Total carbohydrates in grams (g)
  "dietaryFiber": number, // Dietary fiber in grams (g)
  "totalSugars": number, // Total sugars in grams (g) (including natural and added if possible)
  "protein": number, // Protein in grams (g)
  "vitaminD": number, // Vitamin D in micrograms (mcg)
  "calcium": number, // Calcium in milligrams (mg)
  "iron": number, // Iron in milligrams (mg)
  "potassium": number, // Potassium in milligrams (mg)
  "items": [
    // Array of objects, one for each recognized ingredient line from the input
    {
      "qty": number, // The quantity parsed (e.g., 1)
      "unit": string, // The unit parsed (e.g., "cup")
      "food": string, // The food item parsed (e.g., "rice")
      "calories": number, // Estimated calories for THIS specific item quantity
      "weight": string | null // Estimated weight for THIS item quantity (e.g., "195 g"), or null if unknown/not applicable
    }
  ]
}

**Instructions**:
1. Calculate the total nutritional values based on the sum of the individual items identified.
2. Populate *all* fields in the JSON structure with your best numerical estimates. Use 0 for values expected to be zero or negligible (like transFat or cholesterol in plant-based items).
3. The 'items' array should accurately reflect the ingredients parsed from the input string "${currentInput}". Ensure each item object corresponds to a line or distinct part of the input.
4. Ensure the final output is *only* the JSON object, without any leading or trailing text or formatting.
`;

		// Use append to send the constructed prompt as a user message
		append({
			role: 'user',
			content: prompt,
		});

		// Optional: Decide if you want to clear the input after sending.
		// Since `append` doesn't clear it automatically, you might leave it
		// or manage clearing manually if `useChat` provided a `setInput` function.
		// For now, leaving the input might be acceptable.
	};

	return (
		<div id="nutrition-analyzer" className="mx-auto max-w-5xl">
			<div className="grid gap-6 md:grid-cols-[1fr_auto]">
				<div>
					<Card className="mb-4 border-gray-800 bg-gray-900">
						<CardContent className="pt-6">
							<div className="mb-2">
								<h2 className="text-lg font-medium text-white">
									Enter Ingredients
								</h2>
								<p className="text-sm text-gray-400">
									Enter each ingredient on a new line, like &quot;1 cup rice&quot;
									or &quot;10 oz chickpeas&quot;
								</p>
							</div>
							<Textarea
								value={userInput}
								onChange={(e) => setUserInput(e.target.value)}
								placeholder="Enter ingredients here..."
								className="min-h-[200px] resize-none border-gray-700 bg-gray-800 font-mono text-sm text-white placeholder:text-gray-500"
							/>
							<div className="mt-4 flex gap-2">
								<Button
									onClick={handleAnalyzeClick}
									disabled={isLoading}
									className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white"
								>
									{isLoading ? 'Analyzing...' : 'Analyze Nutrition'}
								</Button>
								<Button
									variant="outline"
									onClick={handleClear}
									className="border-gray-700 bg-gray-800 text-white hover:bg-gray-700 hover:text-white"
								>
									Clear
								</Button>
							</div>

							{error && (
								<Alert
									variant="destructive"
									className="mt-4 border-red-900 bg-red-950 text-red-300"
								>
									<AlertCircle className="h-4 w-4" />
									<AlertTitle>Error</AlertTitle>
									<AlertDescription>{error}</AlertDescription>
								</Alert>
							)}
						</CardContent>
					</Card>
					{nutritionData && (
						<Card className="border-gray-800 bg-gray-900">
							<CardContent className="pt-6">
								<Tabs defaultValue="table">
									<TabsList className="mb-4 bg-gray-800">
										<TabsTrigger
											value="table"
											className="data-[state=active]:bg-gray-700"
										>
											Ingredients Table
										</TabsTrigger>
										<TabsTrigger
											value="chart"
											className="data-[state=active]:bg-gray-700"
										>
											Nutrition Chart
										</TabsTrigger>
									</TabsList>
									<TabsContent value="table">
										<NutritionTable items={nutritionData.items} />
									</TabsContent>
									<TabsContent value="chart">
										<NutritionChart data={nutritionData} />
									</TabsContent>
								</Tabs>
							</CardContent>
						</Card>
					)}
				</div>

				{nutritionData && (
					<div className="w-full md:w-[350px]">
						<NutritionFacts data={nutritionData} />
					</div>
				)}
			</div>
		</div>
	);
}
