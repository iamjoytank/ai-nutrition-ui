import * as Dialog from '@radix-ui/react-dialog';
import { Cross2Icon } from '@radix-ui/react-icons';
import type { ChatRequestOptions, CreateMessage, Message } from 'ai';
import { useForm } from 'react-hook-form';

interface NutritionFactFormProps {
	onOpenChange: (open: boolean) => void;
	isOpen: boolean;
	append: (
		message: Message | CreateMessage,
		chatRequestOptions?: ChatRequestOptions
	) => Promise<string | null | undefined>;
}
interface NutritionFactFormData {
	// mealName: string;
	ingredients: string;
	// servingSize: string;
	// preparationMethod: string;
}

export function NutritionFactForm({ append, isOpen, onOpenChange }: NutritionFactFormProps) {
	const {
		register,
		handleSubmit,
		formState: { errors, isValid },
		reset,
		watch,
	} = useForm<NutritionFactFormData>();

	const onSubmit = (data: NutritionFactFormData) => {
		const prompt = `You are NutriNest, a specialized AI assistant focused on **summarizing nutritional information**.

**Task**:  
Estimate the nutritional content of the provided ingredients based on public nutrition data (such as the USDA Food Database). Output the information in the structured format below.

---

**Nutrition Summary**

**Serving size**: <Amount>

**Estimated values per serving:**  
💪 **<Calories> kcal**

- **Carbohydrates**: <g>  
- **Protein**: <g>  
- **Fat**: <g>  

---

**Attributes**  
(Examples: Gluten-free, Dairy-free, Vegan, etc.)

---

**Preparation Overview**  
(Briefly explain how the ingredients might be prepared.)

---

| **Nutrient**           | **Amount**   | **% Daily Value** (Approx.) |
|------------------------|--------------|-----------------------------|
| **Total Fat**          | <g>         | <x>%                       |
| **Saturated Fat**      | <g>         | <x>%                       |
| **Trans Fat**          | <g>         | <x>%                       |
| **Cholesterol**        | <mg>        | <x>%                       |
| **Sodium**             | <mg>        | <x>%                       |
| **Total Carbohydrate** | <g>         | <x>%                       |
| **Dietary Fiber**      | <g>         | <x>%                       |
| **Total Sugars**       | <g>         | -                          |
| **Protein**            | <g>         | <x>%                       |
| **Vitamin D**          | <mcg>       | <x>%                       |
| **Calcium**            | <mg>        | <x>%                       |

---

**Instructions**:  
1. Use publicly available nutritional data (e.g., USDA).  
2. Provide an **approximate** summary—this is for **informational** purposes only.  
3. Return a **complete table** with all nutrient fields populated.

---

**Example Input:**  
Estimate the nutritional content for **${data.ingredients}**.

`;
		append({
			role: 'user',
			content: prompt,
			parts: [
				{
					text: 'You are NutriNest, a specialized AI nutrition assistant.Generate a nutrition facts panel in the following input',
					type: 'text',
				},
			],
		});
		reset();
		onOpenChange(false); // Close the dialog
	};
	return (
		<Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
			{/* Dialog Content */}
			<Dialog.Portal>
				<Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
				<Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 bg-white rounded-lg shadow-xl w-[90vw] max-w-[600px] z-50">
					<Dialog.Title className="text-lg font-semibold mb-2 text-black dark:text-gray">
						Fill out details to get your Nutrition facts
					</Dialog.Title>
					{/* Form */}
					<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
						{/* Meal Name */}
						{/* <div>
							<label
								htmlFor="mealName"
								className="block text-sm font-medium text-gray-700"
							>
								Meal Name
							</label>
							<input
								id="mealName"
								type="text"
								{...register('mealName', { required: 'Meal name is required' })}
								className="mt-1 block py-1 px-2 w-full rounded-md border shadow-sm focus:border-black focus:ring-black bg-white text-black placeholder-gray-400 dark:bg-white dark:text-gray dark:placeholder-gray-500"
								placeholder="Pineapple Turmeric Cauliflower Porridge"
							/>
							{errors.mealName && (
								<p className="text-red-500 text-sm">{errors.mealName.message}</p>
							)}
						</div> */}

						{/* Ingredients */}
						<div>
							<label
								htmlFor="ingredients"
								className="block text-sm font-medium text-gray-700"
							>
								Ingredients
							</label>
							<textarea
								id="ingredients"
								{...register('ingredients', {
									required: 'Ingredients are required',
								})}
								className="mt-1 block py-1 px-2 w-full rounded-md border shadow-sm focus:border-black focus:ring-black bg-white text-black placeholder-gray-400 dark:bg-white dark:text-gray dark:placeholder-gray-500"
								placeholder="Enter ingredients (1 cup rice,10 oz chickpeas)"
								rows={3}
							/>
							{errors.ingredients && (
								<p className="text-red-500 text-sm">{errors.ingredients.message}</p>
							)}
						</div>

						{/* Serving Size */}
						{/* <div>
							<label
								htmlFor="servingSize"
								className="block text-sm font-medium text-gray-700"
							>
								Serving Size
							</label>
							<input
								id="servingSize"
								type="text"
								{...register('servingSize', {
									required: 'Serving size is required',
								})}
								className="mt-1 block py-1 px-2 w-full rounded-md border shadow-sm focus:border-black focus:ring-black bg-white text-black placeholder-gray-400 dark:bg-white dark:text-gray dark:placeholder-gray-500"
								placeholder="Enter serving size 1 cup (140g)"
							/>
							{errors.servingSize && (
								<p className="text-red-500 text-sm">{errors.servingSize.message}</p>
							)}
						</div> */}

						{/* Preparation Method */}
						{/* <div>
							<label
								htmlFor="preparationMethod"
								className="block text-sm font-medium text-gray-700"
							>
								Preparation Method
							</label>
							<textarea
								id="preparationMethod"
								{...register('preparationMethod', {
									required: 'Preparation method is required',
								})}
								className="mt-1 block py-1 px-2 w-full rounded-md border shadow-sm focus:border-black focus:ring-black bg-white text-black placeholder-gray-400 dark:bg-white dark:text-gray dark:placeholder-gray-500"
								placeholder="Boiled cauliflower blended with pineapple, turmeric, and almond milk, sweetened with honey"
								rows={3}
							/>
							{errors.preparationMethod && (
								<p className="text-red-500 text-sm">
									{errors.preparationMethod.message}
								</p>
							)}
						</div> */}

						{/* Submit Button */}
						<button
							type="submit"
							className="flex rounded bg-black items-center justify-center px-4 py-2 text-sm font-medium text-white-500 hover:text-white-700"
							disabled={!isValid}
						>
							Submit
						</button>
					</form>
					{/* Close Button */}
					<Dialog.Close asChild>
						<button
							type="button"
							className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
						>
							<Cross2Icon />
						</button>
					</Dialog.Close>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
