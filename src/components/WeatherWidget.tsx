import React, { useEffect, useState, useRef, JSX } from 'react'

// Replace this with your real OpenWeatherMap API key
const API_KEY = 'YOUR_API_KEY'

type Coord = { lat: number; lon: number }
type CurrentWeather = any
type DailyForecast = { date: string; min: number; max: number; icon: string; desc: string }

// Helper: fetch current weather by coordinates
async function fetchCurrentWeather(coord: Coord) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${coord.lat}&lon=${coord.lon}&units=metric&appid=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch current weather')
  return res.json()
}

// Helper: fetch 5-day / 3-hour forecast and reduce to daily min/max
async function fetchForecast(coord: Coord) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${coord.lat}&lon=${coord.lon}&units=metric&appid=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch forecast')
  const data = await res.json()

  // Aggregate by date (local)
  const days: Record<string, { min: number; max: number; icon: string; desc: string }> = {}
  (data.list || []).forEach((item: any) => {
    const d = new Date(item.dt * 1000)
    const key = d.toISOString().slice(0, 10)
    const temp = item.main.temp
    if (!days[key]) {
      days[key] = { min: temp, max: temp, icon: item.weather[0].icon, desc: item.weather[0].description }
    } else {
      days[key].min = Math.min(days[key].min, temp)
      days[key].max = Math.max(days[key].max, temp)
    }
  })

  // Return next 5 days (including today)
  return Object.keys(days)
    .slice(0, 5)
    .map((k) => ({ date: k, min: Math.round(days[k].min), max: Math.round(days[k].max), icon: days[k].icon, desc: days[k].desc }))
}

// Helper: geocode city name to coordinates
async function geocodeCity(city: string) {
  const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to geocode city')
  const data = await res.json()
  if (!data || data.length === 0) throw new Error('City not found')
  return { lat: data[0].lat, lon: data[0].lon }
}

// Simple AI-style insight generator (deterministic rules)
function generateAiInsight(current: CurrentWeather | null, forecast: DailyForecast[]) {
  if (!current) return 'No data available.'
  const humidity = current.main?.humidity ?? 0
  const wind = current.wind?.speed ?? 0
  const weatherId = current.weather && current.weather[0] && current.weather[0].id

  if (weatherId && weatherId < 700) return 'Wet conditions expected — avoid pesticide spraying and check drainage.'
  if (humidity > 80) return 'High humidity — consider delaying pesticide application.'
  if (wind > 10) return 'Windy conditions — avoid aerial spraying today.'
  if ((forecast[0]?.max ?? 0) >= 30) return 'High temperatures expected — irrigation may be beneficial.'
  return 'Conditions look good for field work. Monitor forecasts for any changes.'
}

export default function WeatherWidget(): JSX.Element {
  const [coord, setCoord] = useState<Coord | null>(null)
  const [city, setCity] = useState<string>('')
  const [current, setCurrent] = useState<CurrentWeather | null>(null)
  const [forecast, setForecast] = useState<DailyForecast[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const refreshRef = useRef<number | null>(null)

  // Fetch weather for given coordinates
  const loadWeather = async (c: Coord) => {
    try {
      setError(null)
      setLoading(true)
      const [cur, fc] = await Promise.all([fetchCurrentWeather(c), fetchForecast(c)])
      setCurrent(cur)
      setForecast(fc)
      setLoading(false)
    } catch (err: any) {
      setLoading(false)
      setError(err.message || 'Unable to load weather')
    }
  }

  // Attempt geolocation on mount
  useEffect(() => {
    let cancelled = false
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (cancelled) return
          const c = { lat: pos.coords.latitude, lon: pos.coords.longitude }
          setCoord(c)
          loadWeather(c)
        },
        (err) => {
          if (cancelled) return
          let msg = 'Unable to fetch location.'
          if (err.code === 1) msg = 'Location permission denied. Please allow access or search by city.'
          else if (err.code === 2) msg = 'Location unavailable. Try searching by city.'
          else if (err.code === 3) msg = 'Location request timed out. Try again or search by city.'
          setError(msg)
        }
      )
    } else {
      setError('Geolocation not supported on this device. Please search by city.')
    }
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Auto-refresh every 10 minutes
  useEffect(() => {
    if (!coord) return
    // clear previous
    if (refreshRef.current) window.clearInterval(refreshRef.current)
    const id = window.setInterval(() => loadWeather(coord), 10 * 60 * 1000)
    refreshRef.current = id
    return () => { window.clearInterval(id) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coord])

  // Search handler (by city)
  const onSearch = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!city) return
    try {
      setLoading(true)
      setError(null)
      const c = await geocodeCity(city)
      setCoord(c)
      await loadWeather(c)
      setLoading(false)
    } catch (err: any) {
      setLoading(false)
      setError(err.message || 'Search failed')
    }
  }

  const insight = generateAiInsight(current, forecast)

  return (
    <div className="bg-white rounded-lg shadow p-6" style={{ borderColor: '#e6f5ec' }}>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <form onSubmit={onSearch} className="flex items-center gap-2 w-full md:w-auto">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search city or use geolocation"
            className="border rounded px-3 py-2 w-full md:w-72"
          />
          <button type="submit" className="bg-green-400 hover:bg-green-500 text-white px-3 py-2 rounded">Search</button>
          <button
            type="button"
            onClick={() => {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                  (p) => {
                    const c = { lat: p.coords.latitude, lon: p.coords.longitude }
                    setCoord(c)
                    loadWeather(c)
                  },
                  (err) => {
                    let msg = 'Unable to fetch location.'
                    if (err.code === 1) msg = 'Location permission denied. Please allow access or search by city.'
                    else if (err.code === 2) msg = 'Location unavailable. Try searching by city.'
                    else if (err.code === 3) msg = 'Location request timed out. Try again or search by city.'
                    setError(msg)
                  }
                )
              } else {
                setError('Geolocation not supported on this device. Please search by city.')
              }
            }}
            className="ml-2 border rounded px-3 py-2 text-sm"
          >Use my location</button>
        </form>

        <div className="flex items-center gap-2">
          <button className="px-3 py-1 rounded-full border text-sm">Current</button>
          <button className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">5-Day</button>
          <button className="px-3 py-1 rounded-full border text-sm">Historical</button>
        </div>
      </div>

      {/* Loading indicator */}
      {loading && (
        <div className="mt-4 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-green-200 border-t-green-500 rounded-full animate-spin" />
        </div>
      )}

      {/* Error alert */}
      {error && (
        <div className="mt-4 p-3 rounded border border-red-200 bg-red-50 text-red-700">{error}</div>
      )}

      {/* Current weather card */}
      {current && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="col-span-2 bg-white p-4 rounded">
            <div className="flex items-center gap-4">
              <img src={`https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`} alt="icon" />
              <div>
                <div className="text-2xl font-bold">{Math.round(current.main.temp)}°C</div>
                <div className="text-sm text-gray-600">{current.weather[0].description}</div>
                <div className="text-sm text-gray-500 mt-2">Humidity: {current.main.humidity}% • Wind: {current.wind.speed} m/s</div>
              </div>
            </div>
            <div className="mt-4 text-sm text-gray-600">Sunrise: {new Date(current.sys.sunrise * 1000).toLocaleTimeString()} • Sunset: {new Date(current.sys.sunset * 1000).toLocaleTimeString()}</div>
          </div>

          <div className="bg-white p-4 rounded">
            <div className="text-sm text-gray-500">Smart Weather Insights</div>
            <div className="mt-2 text-sm text-gray-800">{insight}</div>
          </div>
        </div>
      )}

      {/* 5-day forecast */}
      {forecast && forecast.length > 0 && (
        <div className="mt-6">
          <h4 className="font-semibold mb-3">5-Day Forecast</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {forecast.map((d) => (
              <div key={d.date} className="bg-white p-3 rounded text-center">
                <div className="text-sm text-gray-500">{new Date(d.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</div>
                <img src={`https://openweathermap.org/img/wn/${d.icon}.png`} alt={d.desc} className="mx-auto" />
                <div className="text-green-600 font-semibold">{d.max}°</div>
                <div className="text-sm text-gray-500">{d.min}°</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
