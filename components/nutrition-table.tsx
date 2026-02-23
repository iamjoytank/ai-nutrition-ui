import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface NutritionItem {
  qty: number
  unit: string
  food: string
  calories: number
  weight: string
}

interface NutritionTableProps {
  items: NutritionItem[]
}

export function NutritionTable({ items }: NutritionTableProps) {
  return (
		<div>
			<h3 className="mb-4 text-lg font-medium text-white">Ingredients Breakdown</h3>
			<div className="rounded-md border border-gray-800">
				<Table>
					<TableHeader>
						<TableRow className="text-sm border-b-gray-800 hover:bg-gray-800/50">
							<TableHead className="w-[80px] text-cyan-400">Qty</TableHead>
							<TableHead className="w-[100px] text-cyan-400">Unit</TableHead>
							<TableHead className="text-cyan-400">Food</TableHead>
							<TableHead className="w-[120px] text-right text-cyan-400">
								Calories
							</TableHead>
							<TableHead className="w-[120px] text-right text-cyan-400">
								Weight
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{items.map((item, index) => (
							<TableRow
								key={index}
								className="border-b-gray-800 hover:bg-gray-800/50"
							>
								<TableCell className="text-gray-300">{item.qty || '-'}</TableCell>
								<TableCell className="text-gray-300">{item.unit || '-'}</TableCell>
								<TableCell className="font-medium text-white">
									{item.food}
								</TableCell>
								<TableCell className="text-right text-gray-300">
									{item.calories} kcal
								</TableCell>
								<TableCell className="text-right text-gray-300">
									{item.weight || '0'}
								</TableCell>
							</TableRow>
						))}
						<TableRow className="border-b-gray-800 bg-gray-800/50 hover:bg-gray-800">
							<TableCell colSpan={3} className="text-lg font-medium text-white">
								Total
							</TableCell>
							<TableCell className="text-lg text-right font-bold text-white">
								{items.reduce((sum, item) => sum + item.calories, 0)} kcal
							</TableCell>
							<TableCell className="text-lg text-right text-white">
								{items.reduce((sum, item) => {
									const weight = Number.parseFloat(item.weight);
									return isNaN(weight) ? sum : sum + weight;
								}, 0)}{' '}
								g
							</TableCell>
						</TableRow>
					</TableBody>
				</Table>
			</div>
		</div>
  );
}
