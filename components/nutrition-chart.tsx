'use client';

import { useEffect, useRef } from 'react';

interface NutritionChartProps {
	data: {
		totalFat: number;
		totalCarbohydrate: number;
		protein: number;
		[key: string]: any;
	};
}

export function NutritionChart({ data }: NutritionChartProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		if (!canvasRef.current) return;

		const canvas = canvasRef.current;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		// Clear canvas
		ctx.clearRect(0, 0, canvas.width, canvas.height);

		// Data for the chart
		const macronutrients = [
			{ name: 'Carbs', value: data.totalCarbohydrate, color: '#fbbf24' }, // Yellow
			{ name: 'Protein', value: data.protein, color: '#34d399' }, // Green
			{ name: 'Fat', value: data.totalFat, color: '#fb7185' }, // Red
		];

		const total = macronutrients.reduce((sum, item) => sum + item.value, 0);

		// Draw pie chart
		let startAngle = 0;
		const centerX = canvas.width / 2;
		const centerY = canvas.height / 2;
		const radius = Math.min(centerX, centerY) - 40;

		macronutrients.forEach((item) => {
			const sliceAngle = (item.value / total) * 2 * Math.PI;

			ctx.beginPath();
			ctx.moveTo(centerX, centerY);
			ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
			ctx.closePath();

			ctx.fillStyle = item.color;
			ctx.fill();

			// Draw label
			const labelAngle = startAngle + sliceAngle / 2;
			const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
			const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);

			ctx.fillStyle = '#ffffff';
			ctx.font = 'bold 14px sans-serif';
			ctx.textAlign = 'center';
			ctx.textBaseline = 'middle';
			ctx.fillText(`${Math.round((item.value / total) * 100)}%`, labelX, labelY);

			startAngle += sliceAngle;
		});

		// Draw legend
		const legendY = canvas.height - 30;
		let legendX = 50;

		macronutrients.forEach((item) => {
			// Draw color box
			ctx.fillStyle = item.color;
			ctx.fillRect(legendX, legendY, 15, 15);

			// Draw text
			ctx.fillStyle = '#ffffff';
			ctx.font = '14px sans-serif';
			ctx.textAlign = 'left';
			ctx.textBaseline = 'middle';
			ctx.fillText(`${item.name}: ${item.value}g`, legendX + 20, legendY + 7);

			legendX += 120;
		});
	}, [data]);

	return (
		<div>
			<h3 className="mb-2 text-lg font-medium text-white">Macronutrient Distribution</h3>
			<div className="flex justify-center">
				<canvas ref={canvasRef} width={400} height={300} className="max-w-full" />
			</div>
			<div className="mt-4 grid grid-cols-3 gap-2 text-center">
				<div className="rounded-md bg-yellow-900/30 p-2 border border-yellow-800">
					<p className="text-sm font-medium text-yellow-300">Carbs</p>
					<p className="text-xl  font-bold text-yellow-200">{data.totalCarbohydrate} g</p>
					<p className="text-lg text-yellow-400">
						{Math.round(((data.totalCarbohydrate * 4) / data.calories) * 100)}% of
						calories
					</p>
				</div>
				<div className="rounded-md bg-green-900/30 p-2 border border-green-800">
					<p className="text-sm font-medium text-green-300">Protein</p>
					<p className="text-xl font-bold text-green-200">{data.protein} g</p>
					<p className="text-lg text-green-400">
						{Math.round(((data.protein * 4) / data.calories) * 100)}% of calories
					</p>
				</div>
				<div className="rounded-md bg-red-900/30 p-2 border border-red-800">
					<p className="text-sm font-medium text-red-300">Fat</p>
					<p className="text-xl font-bold text-red-200">{data.totalFat} g</p>
					<p className="text-lg text-red-400">
						{Math.round(((data.totalFat * 9) / data.calories) * 100)}% of calories
					</p>
				</div>
			</div>
		</div>
	);
}
