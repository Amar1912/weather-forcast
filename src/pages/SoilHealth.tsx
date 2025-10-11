import React, { useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * SoilHealth page
 * - Top heading and small input card to mock soil parameter sliders
 * - Overview cards for pH, N, P, K, Moisture, Organic Matter
 * - Nutrient composition analysis placeholders and download report
 */
export default function SoilHealth(): JSX.Element {
  const [pH, setPH] = useState<number>(6.5)
  const [n, setN] = useState<number>(25)
  const [p, setP] = useState<number>(15)
  const [k, setK] = useState<number>(30)
  const [moisture, setMoisture] = useState<number>(60)
  const [organic, setOrganic] = useState<number>(3.5)

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Simple header link cluster (main nav in App.tsx shows the real nav) */}
      <header className="bg-green-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="text-lg font-bold text-green-700">AgroSense</div>
          <div className="text-sm text-gray-600">Soil Health</div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Input card (mock sliders) */}
        <div className="bg-white border rounded-xl p-6 shadow-sm mx-auto max-w-md">
          <h2 className="text-lg font-semibold">Input Soil Parameters</h2>
          <p className="text-sm text-gray-500">Adjust sliders for pH, nutrient levels, and moisture to simulate new data.</p>

          <div className="mt-4 space-y-4">
            <div>
              <label className="text-sm">pH Level <span className="font-medium">{pH}</span></label>
              <input type="range" min={3} max={9} value={pH} onChange={(e) => setPH(Number(e.target.value))} className="w-full" />
            </div>

            <div>
              <label className="text-sm">Nitrogen (ppm) <span className="font-medium">{n}</span></label>
              <input type="range" min={0} max={100} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full" />
            </div>

            <div>
              <label className="text-sm">Phosphorus (ppm) <span className="font-medium">{p}</span></label>
              <input type="range" min={0} max={100} value={p} onChange={(e) => setP(Number(e.target.value))} className="w-full" />
            </div>

            <div>
              <label className="text-sm">Potassium (ppm) <span className="font-medium">{k}</span></label>
              <input type="range" min={0} max={100} value={k} onChange={(e) => setK(Number(e.target.value))} className="w-full" />
            </div>

            <div>
              <label className="text-sm">Moisture (%) <span className="font-medium">{moisture}</span></label>
              <input type="range" min={0} max={100} value={moisture} onChange={(e) => setMoisture(Number(e.target.value))} className="w-full" />
            </div>

            <div>
              <label className="text-sm">Organic Matter (%) <span className="font-medium">{organic}</span></label>
              <input type="range" min={0} max={10} step={0.1} value={organic} onChange={(e) => setOrganic(Number(e.target.value))} className="w-full" />
            </div>

            <div className="mt-4">
              <button className="w-full px-4 py-2 rounded bg-green-100 text-green-700 border border-green-200">Mock Soil Fetch</button>
            </div>
          </div>
        </div>

        {/* Soil Health Overview cards */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-center">Soil Health Overview</h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Reusable stat card */}
            {[
              { title: 'pH Level', value: pH, note: 'Optimal' },
              { title: 'Nitrogen (ppm)', value: n, note: 'Optimal' },
              { title: 'Phosphorus (ppm)', value: p, note: 'Optimal' },
              { title: 'Potassium (ppm)', value: k, note: 'Optimal' },
              { title: 'Moisture (%)', value: moisture, note: 'Optimal' },
              { title: 'Organic Matter (%)', value: organic, note: 'Optimal' },
            ].map((s) => (
              <div key={s.title} className="bg-white border rounded-xl p-6 text-center">
                <div className="text-sm text-gray-500">{s.title}</div>
                <div className="text-3xl font-bold text-green-600 mt-3">{s.value}</div>
                <div className="mt-2 inline-block bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs">{s.note}</div>
                <div className="mt-3 text-xs text-green-400">View Recommendations</div>
              </div>
            ))}
          </div>
        </section>

        {/* Nutrient composition analysis + detailed report */}
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border rounded-lg p-6">
            <h3 className="font-semibold">Nutrient Composition Analysis</h3>
            <p className="text-sm text-gray-500 mt-2">Breakdown of essential soil nutrients.</p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded">Macronutrients chart placeholder</div>
              <div className="bg-gray-50 p-6 rounded">Micronutrients chart placeholder</div>
            </div>
          </div>

          <div className="bg-white border rounded-lg p-6 flex flex-col items-center justify-center">
            <h4 className="font-medium">Detailed Report</h4>
            <p className="text-sm text-gray-500 mt-2">Get a comprehensive analysis of your soil.</p>
            <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded">Download Soil Report</button>
          </div>
        </section>
      </main>

      <footer className="bg-gradient-to-r from-green-300 to-green-100 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm text-gray-700">© 2024 AgroSense AI</div>
      </footer>
    </div>
  )
}
