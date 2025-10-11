import React from 'react'
import WeatherWidget from '../components/WeatherWidget'

export default function Weather(): JSX.Element {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold">Comprehensive Weather Insights</h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-16">
        <WeatherWidget />
      </main>

      <footer className="py-8 bg-gradient-to-r from-green-300 to-green-100 mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-700">© 2024 AgroSense AI</div>
      </footer>
    </div>
  )
}
