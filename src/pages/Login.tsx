import React from 'react'
import AuthCard from '../components/AuthCard'
import { Link } from 'react-router-dom'

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-50 to-white p-6">
      <AuthCard
        image={<img src="https://images.unsplash.com/photo-1526401281623-3f6b1d3f6d28?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" alt="farm" className="w-72 h-72 object-cover rounded-lg" />}
        title="Create Your AgroSense AI Account"
      >
        <form className="space-y-4">
          <label className="block">
            <span className="text-sm">Email</span>
            <input type="email" className="mt-1 block w-full border rounded px-3 py-2" placeholder="john.doe@example.com" />
          </label>

          <label className="block">
            <span className="text-sm">Password</span>
            <input type="password" className="mt-1 block w-full border rounded px-3 py-2" placeholder="••••••••" />
          </label>

          <button type="submit" className="w-full bg-green-300 text-green-900 py-2 rounded font-semibold">Login</button>
          <p className="text-center text-sm">Don't have an account? <Link to="/register" className="text-green-600">Register here</Link></p>
        </form>
      </AuthCard>
    </div>
  )
}
