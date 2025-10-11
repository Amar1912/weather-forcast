import React from 'react'

/**
 * Dashboard page - Farm overview
 * - Top cards for farm, weather, soil, notifications
 * - Predicted yield card, pest alert, region map
 * - Monthly temperature trends chart placeholder
 * - Nutrient levels and disease risk cards
 */
export default function Dashboard(): JSX.Element {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="bg-green-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="text-lg font-bold text-green-700">AgroSense</div>
          <div className="text-sm text-gray-600">Dashboard</div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="bg-white border rounded-lg p-4">
            <div className="text-sm text-gray-500">Green Valley Farm</div>
            <div className="mt-3 h-28 bg-gray-100 rounded"></div>
            <div className="mt-2 text-sm text-gray-500">Size: 150 Acres</div>
          </div>

          <div className="bg-white border rounded-lg p-4">
            <div className="text-sm text-gray-500">California</div>
            <div className="mt-3 text-2xl font-bold text-green-600">25°C</div>
            <div className="text-sm text-gray-500">Humidity: 65%</div>
            <button className="mt-4 bg-green-500 text-white px-3 py-1 rounded text-sm">View Details</button>
          </div>

          <div className="bg-white border rounded-lg p-4 text-center">
            <div className="text-sm text-gray-500">Overall Soil Health</div>
            <div className="mt-3 text-2xl font-bold">78%</div>
            <button className="mt-4 bg-green-100 text-green-700 px-3 py-1 rounded text-sm">View Report</button>
          </div>

          <aside className="bg-white border rounded-lg p-4">
            <div className="text-sm font-semibold">Notifications</div>
            <ul className="mt-3 text-sm text-gray-600 space-y-3">
              <li>New pest control recommendation for corn fields.</li>
              <li>Heavy rainfall expected tomorrow. Prepare irrigation.</li>
              <li>Soil nutrient levels optimized after recent fertilization.</li>
            </ul>
          </aside>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white border rounded-lg p-6">
            <div className="text-sm text-gray-500">Wheat</div>
            <div className="text-3xl font-bold mt-2">3.5 tons/acre</div>
            <div className="mt-4 text-sm text-gray-500">Predicted Yield</div>
          </div>

          <div className="bg-white border rounded-lg p-6">
            <div className="text-sm text-red-500">Pest Alert</div>
            <div className="mt-4">Affected: Corn</div>
            <button className="mt-4 bg-green-100 text-green-700 px-3 py-1 rounded text-sm">View Details</button>
          </div>

          <div className="bg-white border rounded-lg p-6">
            <div className="text-sm text-gray-500">Region Map</div>
            <div className="mt-3 h-28 bg-gray-100 rounded"></div>
          </div>
        </div>

        <div className="mt-8 bg-white border rounded-lg p-6">
          <h3 className="font-medium">Monthly Temperature Trends</h3>
          <div className="mt-4 h-48 bg-gray-50 rounded flex items-center justify-center text-gray-400">Chart placeholder</div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white border rounded-lg p-6 text-center">
            <div className="text-sm text-gray-500">Nutrient Levels</div>
            <div className="mt-4 text-2xl font-bold text-green-600">62%</div>
            <button className="mt-4 bg-green-100 text-green-700 px-3 py-1 rounded text-sm">View Report</button>
          </div>

          <div className="bg-white border rounded-lg p-6 text-center">
            <div className="text-sm text-gray-500">Disease Risk</div>
            <div className="mt-4 text-sm text-red-500">Affected: Tomatoes</div>
            <button className="mt-4 bg-green-100 text-green-700 px-3 py-1 rounded text-sm">View Details</button>
          </div>
        </div>
      </main>

      <footer className="py-8 bg-gradient-to-r from-green-300 to-green-100 mt-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-gray-700">© 2024 AgroSense AI</div>
      </footer>
    </div>
  )
}
