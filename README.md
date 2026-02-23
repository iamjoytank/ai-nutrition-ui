# BioFork – AI Nutrition

A Next.js app for **AI-powered nutrition analysis**. Enter ingredients or full recipes to get structured nutritional data (calories, macros, micronutrients) and view results as a Nutrition Facts panel, table, and chart.

<p align="center">
  <a href="#what-this-project-is-about"><strong>About</strong></a> ·
  <a href="#nutrition-facts-page"><strong>Nutrition Facts Page</strong></a> ·
  <a href="#features"><strong>Features</strong></a> ·
  <a href="#environment-variables"><strong>Environment</strong></a> ·
  <a href="#running-locally"><strong>Running locally</strong></a>
</p>
<br/>

## What this project is about

- **Nutrition analysis** — On the **Nutrition Facts** page, you enter ingredients or a recipe (e.g. “1 cup rice, 10 oz chickpeas”). The AI returns structured JSON with totals and per-ingredient breakdown. Results are shown as a **Nutrition Facts** panel (FDA-style), **Nutrition Table**, and **Nutrition Chart** (NutriNest flow).
- **Stack** — Next.js 15 (App Router), Vercel AI SDK (for the AI analysis call), shadcn/ui, Tailwind CSS.

## Nutrition Facts Page

**Route:** `/nutrition-facts`

- **Input:** Free-text ingredients or recipe, one item per line (e.g. `1 cup rice`, `10 oz chickpeas`).
- **Output:** The AI returns a single JSON object with:
  - Totals: calories, total fat, saturated/trans fat, cholesterol, sodium, total carbohydrate, dietary fiber, total sugars, protein, vitamin D, calcium, iron, potassium.
  - Per-ingredient `items`: qty, unit, food name, calories, weight.
- **UI:** Results are shown in three views:
  - **Nutrition Facts** — FDA-style panel.
  - **Nutrition Table** — Per-ingredient breakdown.
  - **Nutrition Chart** — Visual chart (e.g. D3).
- The prompt enforces USDA-style estimates and a strict JSON shape; the client parses and validates the response before rendering.

## Features

- **Next.js 15** App Router, React Server Components
- **Vercel AI SDK** — Used to call the AI model for nutrition analysis (streaming response, JSON output).
- **shadcn/ui** — Tailwind + Radix UI components.
- **Structured output** — The nutrition analyzer sends a NutriNest prompt and expects **only** a JSON object in the AI reply; the client strips markdown fences, parses JSON, validates required fields, then renders the panel, table, and chart.

## Environment variables

See `.env.example`. For the **Nutrition Facts** page you need at least:

| Variable | Purpose |
|----------|---------|
| `GOOGLE_GENERATIVE_AI_API_KEY` | Google Gemini (default model used for nutrition analysis) |

Other variables may be required if you use other parts of the app (e.g. OpenAI, Fireworks, Postgres, Blob). Do not commit `.env`; use `.env.example` as a template.

## Running locally

1. Copy `.env.example` to `.env` and set `GOOGLE_GENERATIVE_AI_API_KEY` (and any other keys you need).
2. Install and run migrations if you use the full app:

   ```bash
   pnpm install
   pnpm db:migrate
   ```

3. Start the dev server:

   ```bash
   pnpm dev
   ```

App runs at [http://localhost:3000](http://localhost:3000). Open **[http://localhost:3000/nutrition-facts](http://localhost:3000/nutrition-facts)** to use the Nutrition Facts analyzer.
