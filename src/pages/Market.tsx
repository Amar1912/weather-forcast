import React from 'react'

/**
 * Market page
 * - Banner for optimal selling window
 * - Metric cards for Avg Price, Market Volume, Next Event
 * - Chart placeholder for predicted price trends
 * - Table for local market prices
 */
export default function Market(): JSX.Element {
  const rows = [
    { crop: 'Wheat', variety: 'Hard Red Winter', price: '$270.50', updated: '2024-07-20', trend: 'Up' },
    { crop: 'Corn', variety: 'Yellow Dent', price: '$158.75', updated: '2024-07-20', trend: 'Down' },
    { crop: 'Rice', variety: 'Basmati', price: '$372.20', updated: '2024-07-19', trend: 'Up' },
    { crop: 'Soybeans', variety: 'Non-GMO', price: '$280.10', updated: '2024-07-19', trend: 'Up' },
    { crop: 'Barley', variety: 'Malt', price: '$185.00', updated: '2024-07-20', trend: 'Stable' },
    { crop: 'Oats', variety: 'Rolled', price: '$120.30', updated: '2024-07-16', trend: 'Down' },
    { crop: 'Potatoes', variety: 'Russet', price: '$35.80', updated: '2024-07-21', trend: 'Up' },
    { crop: 'Tomatoes', variety: 'Roma', price: '$2.15', updated: '2024-07-21', trend: 'Stable' },
  ]

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-lg bg-green-50 p-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold">Optimal Selling Window Detected!</h2>
              <p className="text-sm text-gray-600 mt-1">Our AI predicts the best time to sell your current crop yield for maximum profit.</p>
            </div>
            <div>
              <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">View Optimal Times</button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border rounded-lg p-6">
            <div className="text-sm text-gray-500">Avg. Crop Price</div>
            <div className="text-2xl font-bold mt-2">$235.40/unit</div>
            <div className="text-sm text-green-500 mt-2">+4.2% (Weekly)</div>
          </div>
          <div className="bg-white border rounded-lg p-6">
            <div className="text-sm text-gray-500">Market Volume</div>
            <div className="text-2xl font-bold mt-2">1.2M units</div>
            <div className="text-sm text-green-500 mt-2">+12.5% (Monthly)</div>
          </div>
          <div className="bg-white border rounded-lg p-6">
            <div className="text-sm text-gray-500">Next Major Event</div>
            <div className="text-xl font-bold mt-2">Harvest Season</div>
            <div className="text-sm text-red-500 mt-2">In 30 Days</div>
          </div>
        </div>

        {/* Price trends chart placeholder */}
        <div className="mt-8 bg-white border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">AI Predicted Price Trends</h3>
            <select className="border rounded p-1 text-sm">
              <option>Wheat</option>
              <option>Corn</option>
              <option>Soybeans</option>
            </select>
          </div>
          <div className="mt-4 h-48 bg-gray-50 rounded flex items-center justify-center text-gray-400">Line chart placeholder</div>
        </div>

        {/* Local market prices table */}
        <div className="mt-8 bg-white border rounded-lg p-6">
          <h3 className="font-medium mb-4">Local Market Prices</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-sm text-gray-500">
                  <th className="pb-3">Crop</th>
                  <th className="pb-3">Variety</th>
                  <th className="pb-3">Avg. Price/Unit</th>
                  <th className="pb-3">Last Update</th>
                  <th className="pb-3">Trend</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {rows.map((r) => (
                  <tr key={r.crop} className="border-t">
                    <td className="py-3">{r.crop}</td>
                    <td className="py-3">{r.variety}</td>
                    <td className="py-3">{r.price}</td>
                    <td className="py-3">{r.updated}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs ${r.trend === 'Up' ? 'bg-green-100 text-green-700' : r.trend === 'Down' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
                        {r.trend}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <footer className="py-8 bg-gradient-to-r from-green-300 to-green-100 mt-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-gray-700">Company &nbsp; Resources &nbsp; Legal &nbsp; Contact</div>
      </footer>
    </div>
  )
}
