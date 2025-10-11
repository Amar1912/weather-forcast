import React, { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'

/**
 * Assistant page - simple chat UI
 * - Left sidebar with quick links
 * - Center chat area with pre-filled conversation (from screenshot)
 * - Input box to append messages (local only)
 */
export default function Assistant(): JSX.Element {
  const [messages, setMessages] = useState<Array<{ from: 'ai' | 'user'; text: string }>>([
    { from: 'ai', text: "Hello! I am AgroSense AI, your personal agricultural assistant. How can I assist you with your farming needs today?" },
    { from: 'user', text: 'My corn crops are showing yellowing leaves. What could be the problem?' },
    { from: 'ai', text: 'Yellowing leaves in corn can indicate several issues, including nitrogen deficiency, poor drainage, or pest infestation. Could you provide more details about the leaf pattern or recent weather conditions?' },
    { from: 'user', text: 'The yellowing is mostly on the older leaves, starting from the tips and moving inward along the midrib.' },
    { from: 'ai', text: 'That sounds typical of nitrogen deficiency. Consider a foliar application of a nitrogen-rich fertilizer or testing your soil to confirm nutrient levels. Would you like a recommendation for specific fertilizers?' },
    { from: 'user', text: "Yes, please recommend a nitrogen-rich fertilizer suitable for corn in humid climates." },
    { from: 'ai', text: 'For humid climates, urea or ammonium sulfate are good choices. Urea (46-0-0) is highly concentrated and readily available. Ammonium sulfate (21-0-0-24S) provides both nitrogen and sulfur, which is beneficial for corn. Always follow application guidelines and consider soil test results for precise dosage.' },
  ])

  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    // Auto-scroll to bottom when messages change
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const send = () => {
    if (!input.trim()) return
    setMessages((m) => [...m, { from: 'user', text: input.trim() }])
    setInput('')
    // simple echo AI response (placeholder)
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'ai', text: "Thanks — I'll look into that and provide suggestions shortly." }])
    }, 800)
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Top header simplified - main nav lives in App.tsx */}
      <header className="bg-green-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="text-lg font-bold text-green-700">AgroSense</div>
          <div className="text-sm text-gray-600">AI Assistant</div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Left sidebar */}
          <aside className="md:col-span-1 bg-white border rounded-lg p-4">
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-center gap-3"><span className="w-2 h-2 bg-green-500 rounded-full"/> Fertilizer Advice</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 bg-green-500 rounded-full"/> Sowing Time</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 bg-green-500 rounded-full"/> Pest Control</li>
              <li className="flex items-center gap-3"><span className="w-2 h-2 bg-green-500 rounded-full"/> Best Crops</li>
            </ul>
          </aside>

          {/* Chat area */}
          <section className="md:col-span-3 flex flex-col h-[70vh]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">AI Assistant</h2>
              <select className="text-sm border rounded p-1">
                <option>English</option>
              </select>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-auto bg-white border rounded-lg p-4 space-y-4">
              {messages.map((m, i) => (
                <div key={i} className={m.from === 'ai' ? 'max-w-3xl' : 'max-w-3xl ml-auto'}>
                  <div className={`inline-block p-3 rounded-lg ${m.from === 'ai' ? 'bg-green-100 text-gray-900' : 'bg-gray-100 text-gray-800'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input area */}
            <div className="mt-4 flex items-center gap-3">
              <button className="p-2 rounded bg-transparent text-gray-500">🎤</button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') send() }}
                placeholder="Ask AgroSense AI..."
                className="flex-1 border rounded px-4 py-2"
              />
              <button onClick={send} className="px-4 py-2 bg-green-500 text-white rounded">Send</button>
            </div>
          </section>
        </div>
      </main>

      <footer className="py-6 bg-gradient-to-r from-green-300 to-green-100">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-gray-700">Company &nbsp; Resources &nbsp; Legal &nbsp; Contact</div>
      </footer>
    </div>
  )
}
