import React from 'react'
import AuthCard from '../components/AuthCard'
import { Link } from 'react-router-dom'

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-50 to-white p-6">
      <AuthCard
        image={<img src="https://images.unsplash.com/photo-1526401281623-3f6b1d3f6d28?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" alt="farm" className="w-72 h-72 object-cover rounded-lg" />}
        title="Create Your AgroSense AI Account"
      >
        <form className="space-y-4">
          <label className="block">
            <span className="text-sm">Full Name</span>
            <input type="text" className="mt-1 block w-full border rounded px-3 py-2" placeholder="John Doe" />
          </label>

          <label className="block">
            <span className="text-sm">Email</span>
            <input type="email" className="mt-1 block w-full border rounded px-3 py-2" placeholder="john.doe@example.com" />
          </label>

          <label className="block">
            <span className="text-sm">Password</span>
            <input type="password" className="mt-1 block w-full border rounded px-3 py-2" placeholder="••••••••" />
          </label>

          <label className="block">
            <span className="text-sm">Confirm Password</span>
            <input type="password" className="mt-1 block w-full border rounded px-3 py-2" placeholder="••••••••" />
          </label>

          <button type="submit" className="w-full bg-green-300 text-green-900 py-2 rounded font-semibold">Register</button>
          <p className="text-center text-sm">Already have an account? <Link to="/login" className="text-green-600">Login here</Link></p>
        </form>
      </AuthCard>
    </div>
  )
}
