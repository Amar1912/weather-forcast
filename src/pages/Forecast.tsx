import React, { useState } from 'react'

/**
 * Forecast (AI Crop Prediction & Analytics)
 * - Left: input form for crop + soil + environment data
 * - Right/Top: chart placeholders and metrics
 * - Middle: AI insights box and download report button
 * - Bottom: Average regional crop data cards
 */
export default function Forecast(): JSX.Element {
  const [cropType, setCropType] = useState('Wheat')
  const [region, setRegion] = useState('Midwest USA')
  const [n, setN] = useState<string>('0.18')
  const [p, setP] = useState<string>('0.12')
  const [k, setK] = useState<string>('0.25')
  const [moisture, setMoisture] = useState<string>('6.5')
  const [predictedYield, setPredictedYield] = useState<number | null>(null)

  // Dummy analyze handler - replace with API call later
  const analyze = () => {
    // Simple deterministic pseudo-calculation for demo purposes
    const base = 50
    const mod = Number(n || 0) * 40 + Number(p || 0) * 30 + Number(k || 0) * 20 + Number(moisture || 0) * 2
    const result = Math.round(base + mod / 2)
    setPredictedYield(result)
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header (kept minimal - app has main nav in App.tsx) */}
      <header className="py-6">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl font-extrabold text-center">AI Crop Prediction & Analytics</h1>
          <p className="mt-2 text-center text-gray-500">Analyze yield performance and forecast your crop output with real-time AI insights.</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left column: Input form */}
          <aside className="lg:col-span-3 bg-white border rounded-lg p-6">
            <h2 className="font-semibold mb-4">Input Crop Data</h2>
            <label className="block text-sm text-gray-600">Crop Type</label>
            <select value={cropType} onChange={(e) => setCropType(e.target.value)} className="mt-1 w-full rounded border p-2">
              <option>Wheat</option>
              <option>Corn</option>
              <option>Soybeans</option>
              <option>Rice</option>
            </select>

            <label className="block text-sm text-gray-600 mt-4">Region</label>
            <select value={region} onChange={(e) => setRegion(e.target.value)} className="mt-1 w-full rounded border p-2">
              <option>Midwest USA</option>
              <option>California</option>
              <option>Texas</option>
            </select>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-gray-500">N</label>
                <input value={n} onChange={(e) => setN(e.target.value)} className="mt-1 w-full rounded border p-2 text-sm" />
              </div>
              <div>
                <label className="text-xs text-gray-500">P</label>
                <input value={p} onChange={(e) => setP(e.target.value)} className="mt-1 w-full rounded border p-2 text-sm" />
              </div>
              <div>
                <label className="text-xs text-gray-500">K</label>
                <input value={k} onChange={(e) => setK(e.target.value)} className="mt-1 w-full rounded border p-2 text-sm" />
              </div>
              <div>
                <label className="text-xs text-gray-500">Moisture</label>
                <input value={moisture} onChange={(e) => setMoisture(e.target.value)} className="mt-1 w-full rounded border p-2 text-sm" />
              </div>
            </div>

            <div className="mt-6">
              <button onClick={analyze} className="w-full bg-gradient-to-r from-green-400 to-green-500 text-white py-2 rounded">Analyze</button>
            </div>
          </aside>

          {/* Center: Charts & metrics */}
          <section className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Yield trends chart placeholder */}
              <div className="bg-white border rounded-lg p-6 h-56 flex flex-col">
                <h3 className="font-medium">Yield Trends (Historical vs Predicted)</h3>
                <div className="flex-1 mt-3 bg-gray-50 rounded flex items-center justify-center text-gray-400">Chart placeholder</div>
              </div>

              {/* Yield comparison chart placeholder */}
              <div className="bg-white border rounded-lg p-6 h-56">
                <h3 className="font-medium">Yield Comparison</h3>
                <div className="mt-3 bg-gray-50 rounded h-full flex items-center justify-center text-gray-400">Bar chart placeholder</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border rounded-lg p-4 text-center">
                <div className="text-xs text-gray-500">Predicted Yield</div>
                <div className="text-2xl font-bold mt-2">{predictedYield ?? '--'}</div>
                <div className="text-xs text-gray-500">Expected: 105 quintals/acre</div>
              </div>
              <div className="bg-white border rounded-lg p-4 text-center">
                <div className="text-xs text-gray-500">Growth Quality</div>
                <div className="text-green-600 font-semibold mt-2">Excellent</div>
              </div>
              <div className="bg-white border rounded-lg p-4 text-center">
                <div className="text-xs text-gray-500">Confidence</div>
                <div className="text-2xl font-bold mt-2">75</div>
              </div>
            </div>

            {/* AI Insights box */}
            <div className="bg-green-50 border border-green-100 rounded-lg p-6">
              <h4 className="font-semibold">AI Insights</h4>
              <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                <li>Consider early irrigation to support initial growth stages for optimal yield.</li>
                <li>Soil moisture levels are slightly below optimal; implement scheduled monitoring.</li>
                <li>Review fertilizer application for phosphorus; potential minor adjustment recommended.</li>
                <li>Prepare for potential late-season pest control based on historical regional data.</li>
              </ul>
            </div>
          </section>

          {/* Right: summary / download button */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="bg-white border rounded-lg p-6">
              <h3 className="font-medium">Quick Summary</h3>
              <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-gray-600">
                <div>Region</div><div className="font-medium">{region}</div>
                <div>Crop</div><div className="font-medium">{cropType}</div>
                <div>Soil NPK</div><div className="font-medium">{n} / {p} / {k}</div>
                <div>Moisture</div><div className="font-medium">{moisture}</div>
              </div>
            </div>

            <div className="bg-white border rounded-lg p-6 flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Download</div>
                <div className="font-medium">Report</div>
              </div>
              <button className="bg-green-500 text-white px-3 py-2 rounded text-sm">Download Report</button>
            </div>
          </aside>
        </div>

        {/* Bottom: Average Regional Crop Data cards */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-center">Average Regional Crop Data</h2>
          <p className="text-center text-gray-500 mt-2">Comparative insights into top-performing crops across various regions.</p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Corn', yield: '150 bu/acre', rainfall: '900 mm/yr', soil: 'Loam', profit: '+18%' },
              { name: 'Wheat', yield: '65 bu/acre', rainfall: '750 mm/yr', soil: 'Clay', profit: '+15%' },
              { name: 'Rice', yield: '6 tons/acre', rainfall: '1200 mm/yr', soil: 'Silty Clay', profit: '+22%' },
              { name: 'Soybeans', yield: '50 bu/acre', rainfall: '800 mm/yr', soil: 'Sandy Loam', profit: '+17%' },
              { name: 'Potatoes', yield: '250 cwt/acre', rainfall: '700 mm/yr', soil: 'Loamy Sand', profit: '+19%' },
              { name: 'Cotton', yield: '1200 lbs/acre', rainfall: '650 mm/yr', soil: 'Silt Loam', profit: '+20%' },
            ].map((c) => (
              <div key={c.name} className="bg-white border rounded-lg p-4">
                <div className="h-36 bg-gray-100 rounded mb-4 flex items-center justify-center text-gray-400">Image</div>
                <div className="font-semibold">{c.name}</div>
                <div className="text-sm text-gray-600 mt-1">Avg Yield: <span className="font-medium text-gray-800">{c.yield}</span></div>
                <div className="text-sm text-gray-600">Rainfall: {c.rainfall}</div>
                <div className="text-sm text-gray-600">Soil Type: {c.soil}</div>
                <div className="text-sm text-green-600 mt-2">Profit Margin: {c.profit}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-12 py-8 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-gray-500">© 2024 AgroSense AI</div>
      </footer>
    </div>
  )
}
