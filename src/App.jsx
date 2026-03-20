import { useState } from 'react'

// Script categories
const CATEGORIES = [
  { id: 'lifestyle', name: 'Lifestyle', icon: '🌟' },
  { id: 'beauty', name: 'Beauty & Skincare', icon: '💄' },
  { id: 'fitness', name: 'Fitness', icon: '💪' },
  { id: 'food', name: 'Food & Cooking', icon: '🍳' },
  { id: 'education', name: 'Education', icon: '📚' },
  { id: 'comedy', name: 'Comedy & Entertainment', icon: '😂' },
  { id: 'business', name: 'Business', icon: '💼' },
  { id: 'tech', name: 'Tech & Gaming', icon: '🎮' },
]

const DURATIONS = [
  { id: '15', name: '15 sec', desc: 'Quick hook' },
  { id: '30', name: '30 sec', desc: 'Most popular' },
  { id: '60', name: '60 sec', desc: 'Detailed' },
  { id: '90', name: '90+ sec', desc: 'In-depth' },
]

const STYLES = [
  { id: 'casual', name: 'Casual & Friendly' },
  { id: 'energetic', name: 'High Energy' },
  { id: 'professional', name: 'Professional' },
  { id: 'funny', name: 'Humorous' },
  { id: 'storytelling', name: 'Storytelling' },
]

export default function App() {
  const [step, setStep] = useState(1) // 1: form, 2: loading, 3: result
  const [formData, setFormData] = useState({
    category: 'lifestyle',
    duration: '30',
    style: 'casual',
    topic: '',
    audience: '',
    extraContext: '',
  })
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [generationsLeft, setGenerationsLeft] = useState(3) // Free tier limit

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.topic.trim()) {
      setError('Please enter a topic for your video')
      return
    }
    if (generationsLeft <= 0) {
      setError('You\'ve used all free generations. Please upgrade to Pro.')
      return
    }

    setError('')
    setStep(2)

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate script')
      }

      setResult(data)
      setGenerationsLeft(prev => prev - 1)
      setStep(3)
    } catch (err) {
      setError(err.message)
      setStep(1)
    }
  }

  const handleReset = () => {
    setFormData({
      category: 'lifestyle',
      duration: '30',
      style: 'casual',
      topic: '',
      audience: '',
      extraContext: '',
    })
    setResult(null)
    setStep(1)
  }

  const copyToClipboard = () => {
    if (result?.script) {
      navigator.clipboard.writeText(result.script)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-tiktok-red to-tiktok-cyan flex items-center justify-center">
              <span className="text-xl">▶</span>
            </div>
            <span className="text-xl font-bold">TikScript AI</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">
              {generationsLeft} free generations left
            </span>
            <button className="px-4 py-2 bg-tiktok-red rounded-lg text-sm font-medium hover:opacity-90 transition">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto">

          {/* Hero Section - Only show on step 1 */}
          {step === 1 && (
            <div className="text-center mb-12 animate-fadeIn">
              <div className="inline-block px-4 py-2 rounded-full bg-tiktok-red/10 border border-tiktok-red/30 text-tiktok-red text-sm mb-6">
                🎬 AI-Powered Script Generator
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
                Create <span className="gradient-text">Viral Scripts</span><br />
                in Seconds
              </h1>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Generate professional TikTok scripts with AI. Used by 10,000+ creators.
                Just describe your video idea and get a complete script instantly.
              </p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-center">
              {error}
            </div>
          )}

          {/* Form - Step 1 */}
          {step === 1 && (
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 animate-fadeIn">
              {/* Category Selection */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  What's your content category?
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, category: cat.id }))}
                      className={`p-4 rounded-xl text-left transition-all ${
                        formData.category === cat.id
                          ? 'bg-tiktok-red/20 border-tiktok-red border-2'
                          : 'bg-white/5 border border-white/10 hover:border-white/20'
                      }`}
                    >
                      <span className="text-2xl">{cat.icon}</span>
                      <p className="text-sm mt-2">{cat.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Topic Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  What's your video about? *
                </label>
                <input
                  type="text"
                  value={formData.topic}
                  onChange={(e) => setFormData(prev => ({ ...prev, topic: e.target.value }))}
                  placeholder="e.g., 3 morning habits that changed my life, How to make perfect pasta..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-tiktok-red focus:outline-none transition"
                />
              </div>

              {/* Duration & Style Row */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Video Duration
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {DURATIONS.map(dur => (
                      <button
                        key={dur.id}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, duration: dur.id }))}
                        className={`p-3 rounded-xl text-sm transition-all ${
                          formData.duration === dur.id
                            ? 'bg-tiktok-red/20 border-tiktok-red border'
                            : 'bg-white/5 border border-white/10 hover:border-white/20'
                        }`}
                      >
                        <span className="font-medium">{dur.name}</span>
                        <span className="text-gray-500 text-xs block">{dur.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Style
                  </label>
                  <select
                    value={formData.style}
                    onChange={(e) => setFormData(prev => ({ ...prev, style: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-tiktok-red focus:outline-none transition"
                  >
                    {STYLES.map(style => (
                      <option key={style.id} value={style.id} className="bg-gray-900">
                        {style.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Optional Fields */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Target Audience (optional)
                  </label>
                  <input
                    type="text"
                    value={formData.audience}
                    onChange={(e) => setFormData(prev => ({ ...prev, audience: e.target.value }))}
                    placeholder="e.g., Gen Z, busy moms, fitness beginners..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-tiktok-red focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Extra Context (optional)
                  </label>
                  <input
                    type="text"
                    value={formData.extraContext}
                    onChange={(e) => setFormData(prev => ({ ...prev, extraContext: e.target.value }))}
                    placeholder="e.g., Must mention my product, Keep it funny..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-tiktok-red focus:outline-none transition"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!formData.topic.trim()}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-tiktok-red to-pink-500 text-white font-semibold text-lg hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed animate-pulse-glow"
              >
                ✨ Generate Script
              </button>
            </form>
          )}

          {/* Loading - Step 2 */}
          {step === 2 && (
            <div className="glass rounded-2xl p-12 text-center animate-fadeIn">
              <div className="inline-block w-16 h-16 border-4 border-tiktok-red border-t-transparent rounded-full animate-spin mb-6"></div>
              <h2 className="text-2xl font-bold mb-2">Creating Your Script...</h2>
              <p className="text-gray-400">AI is crafting the perfect script for your video</p>
            </div>
          )}

          {/* Result - Step 3 */}
          {step === 3 && result && (
            <div className="animate-fadeIn">
              <div className="glass rounded-2xl p-8 mb-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">Your Script is Ready! 🎉</h2>
                    <p className="text-gray-400 text-sm">Generated with {result.model}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={copyToClipboard}
                      className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition text-sm"
                    >
                      📋 Copy
                    </button>
                    <button
                      onClick={handleReset}
                      className="px-4 py-2 rounded-lg bg-tiktok-red hover:opacity-90 transition text-sm"
                    >
                      Generate Another
                    </button>
                  </div>
                </div>

                <div className="bg-black/30 rounded-xl p-6 whitespace-pre-wrap text-gray-200 leading-relaxed font-mono text-sm">
                  {result.script}
                </div>
              </div>

              {/* Tips */}
              <div className="glass rounded-2xl p-6">
                <h3 className="font-semibold mb-4">💡 Pro Tips for This Script</h3>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="font-medium text-tiktok-cyan mb-1">Hook</p>
                    <p className="text-gray-400">Deliver the first line with energy and eye contact</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="font-medium text-tiktok-cyan mb-1">Pacing</p>
                    <p className="text-gray-400">Keep transitions quick - no pauses between sections</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="font-medium text-tiktok-cyan mb-1">CTA</p>
                    <p className="text-gray-400">Point to the follow button when asking for follows</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Pricing Section - Only show on step 1 */}
          {step === 1 && (
            <div className="mt-16">
              <h2 className="text-3xl font-bold text-center mb-8">Simple Pricing</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="glass rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-2">Free</h3>
                  <p className="text-3xl font-bold mb-4">$0<span className="text-lg text-gray-400">/mo</span></p>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>✓ 3 generations/day</li>
                    <li>✓ Basic templates</li>
                    <li>✓ All categories</li>
                  </ul>
                </div>

                <div className="glass rounded-2xl p-6 border-2 border-tiktok-red relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-tiktok-red rounded-full text-xs font-medium">
                    MOST POPULAR
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Pro</h3>
                  <p className="text-3xl font-bold mb-4">$9<span className="text-lg text-gray-400">/mo</span></p>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>✓ Unlimited generations</li>
                    <li>✓ Advanced AI models</li>
                    <li>✓ Script history</li>
                    <li>✓ Priority support</li>
                  </ul>
                </div>

                <div className="glass rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-2">Agency</h3>
                  <p className="text-3xl font-bold mb-4">$29<span className="text-lg text-gray-400">/mo</span></p>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>✓ Everything in Pro</li>
                    <li>✓ Team collaboration</li>
                    <li>✓ API access</li>
                    <li>✓ Custom templates</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 text-sm">
        <p>© 2026 TikScript AI. Made for creators.</p>
      </footer>
    </div>
  )
}