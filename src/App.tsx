import React from 'react'
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import CropDetector from './pages/CropDetector'
import Forecast from './pages/Forecast'
import Weather from './pages/Weather'
import SoilHealth from './pages/SoilHealth'
import Market from './pages/Market'
import Assistant from './pages/Assistant'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-sky-50">
        <header className="p-4 border-b bg-white/50">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Link to="/" className="text-green-600 font-bold">AgroSense</Link>
              <nav className="hidden md:flex items-center gap-4 text-sm">
                <NavLink to="/" className={({isActive}) => isActive ? 'text-green-700 font-medium' : 'text-gray-700 hover:text-green-600'}>Home</NavLink>
                <NavLink to="/crop-detector" className={({isActive}) => isActive ? 'text-green-700 font-medium' : 'text-gray-700 hover:text-green-600'}>Crop Detector</NavLink>
                <NavLink to="/weather" className={({isActive}) => isActive ? 'text-green-700 font-medium' : 'text-gray-700 hover:text-green-600'}>Weather</NavLink>
                <NavLink to="/soil-health" className={({isActive}) => isActive ? 'text-green-700 font-medium' : 'text-gray-700 hover:text-green-600'}>Soil Health</NavLink>
                <NavLink to="/market" className={({isActive}) => isActive ? 'text-green-700 font-medium' : 'text-gray-700 hover:text-green-600'}>Market</NavLink>
                <NavLink to="/assistant" className={({isActive}) => isActive ? 'text-green-700 font-medium' : 'text-gray-700 hover:text-green-600'}>AI Assistant</NavLink>
                <NavLink to="/dashboard" className={({isActive}) => isActive ? 'text-green-700 font-medium' : 'text-gray-700 hover:text-green-600'}>Dashboard</NavLink>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <Link to="/login" className="px-4 py-2 rounded bg-black text-white text-sm">Login</Link>
              <Link to="/register" className="px-4 py-2 rounded border border-green-300 text-green-700 text-sm">Register</Link>
            </div>
          </div>
        </header>

        <main className="py-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/crop-detector" element={<CropDetector />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/soil-health" element={<SoilHealth />} />
            <Route path="/market" element={<Market />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
