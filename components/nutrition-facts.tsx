import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

interface NutritionFactsProps {
  data: {
    calories: number
    totalFat: number
    saturatedFat: number
    transFat: number
    cholesterol: number
    sodium: number
    totalCarbohydrate: number
    dietaryFiber: number
    totalSugars: number
    protein: number
    vitaminD: number
    calcium: number
    iron: number
    potassium: number
  }
}

export function NutritionFacts({ data }: NutritionFactsProps) {
  return (
    <Card className="sticky top-4 w-full border-gray-800 bg-gray-900">
      <CardContent className="p-0">
        <div className="bg-gray-900 p-4 text-white">
          <h2 className="mb-1 text-2xl font-bold">Nutrition Facts</h2>
          <p className="text-sm text-gray-400">Amount Per Serving</p>

          <div className="mt-2 flex items-baseline justify-between">
            <h3 className="text-xl font-bold">Calories</h3>
            <span className="text-3xl font-bold">{data.calories}</span>
          </div>

          <p className="mt-1 text-right text-xs text-gray-400">% Daily Value*</p>
          <Separator className="my-2 bg-gray-700" />

          <NutritionItem
            name="Total Fat"
            amount={`${data.totalFat}g`}
            percentage={Math.round((data.totalFat * 100) / 78)}
          />
          <NutritionSubItem
            name="Saturated Fat"
            amount={`${data.saturatedFat} g`}
            percentage={Math.round((data.saturatedFat * 100) / 20)}
          />
          <NutritionSubItem name="Trans Fat" amount={`${data.transFat} g`} />

          <NutritionItem
            name="Cholesterol"
            amount={`${data.cholesterol} mg`}
            percentage={Math.round((data.cholesterol * 100) / 300)}
          />

          <NutritionItem
            name="Sodium"
            amount={`${data.sodium} mg`}
            percentage={Math.round((data.sodium * 100) / 2300)}
          />

          <NutritionItem
            name="Total Carbohydrate"
            amount={`${data.totalCarbohydrate} g`}
            percentage={Math.round((data.totalCarbohydrate * 100) / 300)}
          />

          <NutritionSubItem
            name="Dietary Fiber"
            amount={`${data.dietaryFiber} g`}
            percentage={Math.round((data.dietaryFiber * 100) / 25)}
          />

          <NutritionSubItem name="Total Sugars" amount={`${data.totalSugars} g`} />

          <NutritionItem
            name="Protein"
            amount={`${data.protein} g`}
            percentage={Math.round((data.protein * 100) / 50)}
          />

          <Separator className="my-2 bg-gray-700" />

          <NutritionItem
            name="Vitamin D"
            amount={`${data.vitaminD} μg`}
            percentage={Math.round((data.vitaminD * 100) / 20)}
          />

          <NutritionItem
            name="Calcium"
            amount={`${data.calcium} mg`}
            percentage={Math.round((data.calcium * 100) / 1300)}
          />

          <NutritionItem name="Iron" amount={`${data.iron} mg`} percentage={Math.round((data.iron * 100) / 18)} />

          <NutritionItem
            name="Potassium"
            amount={`${data.potassium} mg`}
            percentage={Math.round((data.potassium * 100) / 4700)}
          />

          <p className="mt-4 text-xs text-gray-400">* Percent Daily Values are based on a 2,000 calorie diet.</p>
        </div>
      </CardContent>
    </Card>
  )
}

interface NutritionItemProps {
  name: string
  amount: string
  percentage?: number
}

function NutritionItem({ name, amount, percentage }: NutritionItemProps) {
  return (
    <div className="flex items-center justify-between border-b border-gray-800 py-1.5 text-sm">
      <span className="font-medium">{name}</span>
      <div className="flex items-center gap-4">
        <span>{amount}</span>
        {percentage !== undefined && <span className="w-8 text-right font-bold">{percentage}%</span>}
      </div>
    </div>
  )
}

function NutritionSubItem({ name, amount, percentage }: NutritionItemProps) {
  return (
    <div className="flex items-center justify-between border-b border-gray-800 py-1.5 pl-4 text-sm">
      <span>{name}</span>
      <div className="flex items-center gap-4">
        <span>{amount}</span>
        {percentage !== undefined && <span className="w-8 text-right font-bold">{percentage}%</span>}
      </div>
    </div>
  )
}
