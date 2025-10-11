import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * CropDetector page
 * - Top navigation (matches project style)
 * - Page title and description
 * - Centered upload card with drag & drop + browse file input
 * - Small image preview and filename shown after selection
 * - Footer with green gradient
 */
export default function CropDetector(): JSX.Element {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  // Handle files selected via input or drop
  const handleFile = (f: File) => {
    setFile(f)
    // create a local preview URL
    setPreview(URL.createObjectURL(f))
  }

  const onInputChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const f = e.target.files && e.target.files[0]
    if (f) handleFile(f)
  }

  const onDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const f = e.dataTransfer.files && e.dataTransfer.files[0]
    if (f) handleFile(f)
  }

  const onDragOver: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const onDragLeave: React.DragEventHandler<HTMLDivElement> = () => {
    setIsDragging(false)
  }

  return (
    <div className="min-h-screen flex flex-col text-gray-900 antialiased">
      {/* Header / Nav - simplified to match the screenshot */}
      <header className="bg-green-100">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="text-xl font-bold text-green-700">✽</div>
            <nav className="text-sm space-x-4 hidden md:flex">
              <a href="#" className="text-gray-700 hover:underline">Home</a>
              <a href="#" className="text-gray-700 hover:underline">Dashboard</a>
              <a href="#" className="text-gray-900 font-medium">Crop Detector</a>
              <a href="#" className="text-gray-700 hover:underline">Weather</a>
              <a href="#" className="text-gray-700 hover:underline">AI Assistant</a>
              <a href="#" className="text-gray-700 hover:underline">Market</a>
              <a href="#" className="text-gray-700 hover:underline">Soil Health</a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded bg-transparent text-gray-700">🔍 Search</button>
            <Link to="/login" className="px-4 py-1 rounded bg-black text-white text-sm">Login</Link>
            <Link to="/register" className="px-4 py-1 rounded border border-green-300 text-green-700 text-sm">Register</Link>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-6 py-12">
          {/* Page heading */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-center">Crop Detection & Analysis</h1>
          <p className="mt-4 text-center text-gray-600">Upload an image of your crop to receive instant insights into its type, growth stage, and overall health.</p>

          {/* Upload card (centered) */}
          <div className="mt-12 bg-white rounded-2xl shadow p-8">
            <h2 className="text-xl font-semibold text-center">Upload Your Crop Image</h2>
            <p className="text-center text-sm text-gray-500 mt-2">Drag & drop your crop image here, or click to browse.</p>

            {/* Upload area */}
            <div
              onDrop={onDrop}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`mt-8 cursor-pointer rounded-lg border-2 ${isDragging ? 'border-green-400 bg-green-50' : 'border-dashed border-green-200'} p-10 flex flex-col items-center justify-center`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onInputChange}
              />

              {/* Camera icon / placeholder */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow text-green-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M4 5a2 2 0 00-2 2v6a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-2.172a2 2 0 01-1.414-.586L11.172 3.586A2 2 0 009.758 3H8.242a2 2 0 01-1.414.586L5.414 4.414A2 2 0 014 5z" />
                </svg>
              </div>

              {/* Upload hint */}
              <div className="mt-6 text-center text-gray-600">Drag your image here</div>
              <div className="mt-2 text-sm text-gray-500">or</div>

              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click() }}
                className="mt-4 inline-block bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded text-sm"
              >
                Browse Files
              </button>

              {/* Preview area: when a file is selected show thumbnail + name */}
              {preview && (
                <div className="mt-6 w-full flex items-center gap-4">
                  <img src={preview} alt={file?.name ?? 'preview'} className="w-24 h-24 object-cover rounded-md border" />
                  <div>
                    <div className="font-medium">{file?.name}</div>
                    <div className="text-sm text-gray-500">{file ? `${Math.round(file.size / 1024)} KB` : ''}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-green-300 to-green-100">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="text-sm text-gray-700">Company &nbsp;&nbsp; Resources &nbsp;&nbsp; Legal &nbsp;&nbsp; Contact</div>
          <div className="flex items-center gap-3 text-gray-700">
            <a href="#" className="text-sm">f</a>
            <a href="#" className="text-sm">t</a>
            <a href="#" className="text-sm">ig</a>
            <a href="#" className="text-sm">in</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
