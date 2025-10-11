import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * Home - Landing page
 * This component implements the main landing page from the provided design.
 * Each major visual block is annotated with JSX comments so it's easy to
 * understand and modify.
 */
export default function Home(): React.ReactElement {
  // Refs for each major section so we can observe visibility
  const sectionsRef = useRef<Array<HTMLElement | null>>([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const sections = sectionsRef.current.filter(Boolean) as HTMLElement[]
    if (sections.length === 0) return

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sections.findIndex((s) => s === entry.target)
            if (idx !== -1) setActiveIndex(idx)
          }
        })
      },
      { threshold: 0.55 }
    )

    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const sections = ['Hero', 'Features', 'About', 'Testimonials', 'CTA']

  return (
    <div className="text-gray-900 antialiased">
      {/* ===== Top navigation ===== */}
      {/* ===== Hero ===== */}
      <section
        id="hero"
        aria-label="Hero"
        ref={(el) => (sectionsRef.current[0] = el)}
        className="relative bg-[url('/hero-bg.jpg')] bg-center bg-cover min-h-screen"
      >
        {/* Background overlay to improve text legibility */}
        <div className="absolute inset-0 bg-black/25"></div>

  <div className="relative max-w-6xl mx-auto px-6 py-24">
          {/* Hero content container */}
          <div className="max-w-3xl text-center mx-auto">
            {/* Main heading */}
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
              Empowering Farmers with AI & Weather Intelligence
            </h1>

            {/* Subheading / description */}
            <p className="mt-6 text-lg text-white/90">
              Leverage cutting-edge artificial intelligence and precise weather
              forecasting to optimize crop yields, manage resources efficiently, and
              cultivate a sustainable future for your farm.
            </p>

            {/* Primary CTA buttons */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <a href="#features" className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium">Get Started</a>
              <a href="#dashboard" className="inline-block bg-white/80 text-green-700 px-6 py-3 rounded-lg font-medium">Explore Dashboard</a>
            </div>
          </div>
        </div>
  </section>

      {/* ===== Features: 3 cards row ===== */}
  <section id="features" ref={(el) => (sectionsRef.current[1] = el)} className="max-w-6xl mx-auto px-6 py-16 min-h-screen">
        {/* Section heading */}
        <h2 className="text-2xl font-bold text-center">Key Features to Revolutionize Your Farm</h2>

        {/* Cards grid - each card is a small feature */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature card: AI Weather Forecast */}
          <article className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="flex items-center justify-center mb-4">
              {/* Icon placeholder */}
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600">☁️</div>
            </div>
            <h3 className="font-semibold">AI Weather Forecast</h3>
            <p className="mt-2 text-sm text-gray-600">Predict localized weather patterns with high accuracy to plan planting, irrigation, and harvesting effectively.</p>
          </article>

          {/* Feature card: Crop Detection */}
          <article className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600">🌱</div>
            </div>
            <h3 className="font-semibold">Crop Detection</h3>
            <p className="mt-2 text-sm text-gray-600">Identify crop health issues, pest infestations, and nutrient deficiencies early with advanced image analysis.</p>
          </article>

          {/* Feature card: Yield Prediction */}
          <article className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600">📈</div>
            </div>
            <h3 className="font-semibold">Yield Prediction</h3>
            <p className="mt-2 text-sm text-gray-600">Forecast expected yields based on historical data, weather models, and soil conditions for better market planning.</p>
          </article>
        </div>
  </section>

      {/* ===== About / Why choose us ===== */}
      <section id="about" ref={(el) => (sectionsRef.current[2] = el)} className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-8 min-h-screen">
          {/* Left column: text (why choose us) */}
          <div className="md:w-2/3">
            <h2 className="text-2xl font-bold">Why Choose AgroSense AI?</h2>
            <p className="mt-4 text-gray-700">AgroSense AI is more than just a tool; it's your strategic partner in modern agriculture. We combine deep farming expertise with state-of-the-art artificial intelligence to deliver actionable insights that truly make a difference.</p>

            {/* Bullet points summarizing benefits */}
            <ul className="mt-6 space-y-3 text-gray-600">
              <li>• Precision Farming — Optimize decisions with data-driven recommendations.</li>
              <li>• Enhanced Efficiency — Automate routine tasks and streamline operations.</li>
              <li>• Sustainable Growth — Reduce waste and promote eco-friendly practices.</li>
              <li>• Increased Profitability — Boost yields and minimize risks for higher returns.</li>
            </ul>
          </div>

          {/* Right column: illustration / image placeholder */}
          <div className="md:w-1/3">
            {/* In the real project replace the div below with an <img src={...} alt=... /> */}
            <div className="w-full h-48 bg-white rounded-xl shadow-lg flex items-center justify-center">
              <span className="text-sm text-gray-400">Illustration / image</span>
            </div>
          </div>
        </div>
  </section>

      {/* ===== Testimonials ===== */}
  <section id="testimonials" ref={(el) => (sectionsRef.current[3] = el)} className="max-w-6xl mx-auto px-6 py-16 min-h-screen">
        <h2 className="text-2xl font-bold text-center">What Our Farmers Say</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Testimonial item - repeat pattern */}
          <blockquote className="bg-white rounded-xl p-6 shadow-sm text-center">
            <p className="text-sm text-gray-600">“AgroSense AI has transformed how I manage my farm. Their yield predictions are incredibly accurate — a game-changer.”</p>
            <footer className="mt-4 text-sm font-medium">Aisha Sharma — Organic Farmer, Punjab</footer>
          </blockquote>

          <blockquote className="bg-white rounded-xl p-6 shadow-sm text-center">
            <p className="text-sm text-gray-600">“The weather forecasts are so precise, I can now make informed irrigation decisions without wasting water.”</p>
            <footer className="mt-4 text-sm font-medium">Ben Carter — Crop Specialist, California</footer>
          </blockquote>

          <blockquote className="bg-white rounded-xl p-6 shadow-sm text-center">
            <p className="text-sm text-gray-600">“Pest detection used to be a headache. With AgroSense AI, I get early alerts and recommendations that save my crops.”</p>
            <footer className="mt-4 text-sm font-medium">Maria Rodriguez — Farm Owner, Texas</footer>
          </blockquote>
        </div>
  </section>

      {/* ===== Call to action with background image ===== */}
      <section id="cta" ref={(el) => (sectionsRef.current[4] = el)} className="relative bg-[url('/cta-bg.jpg')] bg-center bg-cover min-h-screen">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white">See Your Farm Data in Action</h3>
          <p className="mt-4 text-white/90">Our AI platform processes vast amounts of agricultural data to provide you with clear, actionable insights, helping you make smarter decisions.</p>
          <div className="mt-6">
            <a href="#dashboard" className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg">Explore Analytics Now</a>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="bg-gradient-to-r from-green-300 to-green-100 mt-8">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm text-gray-700">© 2024 AgroSense AI. All rights reserved.</p>
            <div className="mt-4 md:mt-0 space-x-4 text-sm">
              <a href="#" className="text-gray-700 hover:underline">Company</a>
              <a href="#" className="text-gray-700 hover:underline">Resources</a>
              <a href="#" className="text-gray-700 hover:underline">Legal</a>
              <a href="#" className="text-gray-700 hover:underline">Contact</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ===== Vertical single-line scrollbar with animated dot & page number ===== */}
      <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50 flex items-center">
        {/* Track (single thin line) */}
        <div className="relative flex items-center">
          <div className="w-px bg-gray-300 h-64 rounded" aria-hidden></div>

          {/* Animated dot: position using percentage based on activeIndex */}
          <div
            className="absolute left-1/2 -translate-x-1/2 bg-green-600 w-3 h-3 rounded-full transition-all duration-500 ease-out"
            style={{
              top:
                sections.length > 1
                  ? `calc(${(activeIndex / (sections.length - 1)) * 100}% )`
                  : '0%'
            }}
          />
        </div>

        {/* Page number label */}
        <div className="ml-3 text-sm font-semibold text-gray-700">
          {String(activeIndex + 1).padStart(2, '0')}
        </div>
      </div>
    </div>
  )
}
