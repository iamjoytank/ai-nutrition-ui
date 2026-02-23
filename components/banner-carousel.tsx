"use client"

import Link from "next/link"
import { useState, useEffect } from "react"

const carouselImages = [
  {
    url: "/banner-1.png",
    alt: "Nutrition app with fruits",
  },
  {
    url: "/banner-2.png",
    alt: "Nutrition tracking with vegetables",
  },
  {
    url: "/banner-3.png",
    alt: "Mobile nutrition analysis",
  },
]

export function BannerCarousel() {
  const [current, setCurrent] = useState(0)

  const next = () => {
    setCurrent((current) => (current === carouselImages.length - 1 ? 0 : current + 1))
  }

  useEffect(() => {
    const interval = setInterval(() => {
      next()
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
		<div className="relative h-[360px] w-full overflow-hidden sm:h-[400px] md:h-[500px] lg:h-[600px]">
			{/* Carousel images */}
			<div className="absolute inset-0">
				{carouselImages.map((image, index) => (
					<div
						key={index}
						className={`absolute inset-0 transition-opacity duration-1000 ${
							index === current ? 'opacity-100' : 'opacity-0'
						}`}
					>
						<div className="absolute inset-0 bg-black/30 z-10" />
						<img
							src={image.url || '/placeholder.svg'}
							alt={image.alt}
							className="h-full w-full object-cover"
						/>
					</div>
				))}
			</div>

			{/* Content */}
			<div className="relative z-20 flex h-full flex-col items-center justify-center px-4 text-center">
				<h1 className="mb-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl">
					Nutrition Analysis
				</h1>
				<p className="mx-auto max-w-2xl text-xs sm:text-sm md:text-base lg:text-lg text-gray-200">
					Enter your ingredients to get detailed nutritional information. Perfect for meal
					planning, dietary tracking, and making healthier food choices.
				</p>
				<div className="mt-4">
					<Link
						className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-md text-xs sm:text-sm md:text-base font-medium"
						href={'/nutrition-facts'}
					>
						Get Started
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							className="ml-2 inline-block h-4 w-4 sm:h-5 sm:w-5"
						>
							<path d="M5 12h14" />
							<path d="m12 5 7 7-7 7" />
						</svg>
					</Link>
				</div>
			</div>

			{/* Indicators */}
			<div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
				{carouselImages.map((_, index) => (
					<button
						key={index}
						className={`h-2 w-2 sm:h-3 sm:w-3 rounded-full ${
							index === current ? 'bg-white' : 'bg-white/50'
						} transition-all duration-300`}
						onClick={() => setCurrent(index)}
					/>
				))}
			</div>
		</div>
  );
}
