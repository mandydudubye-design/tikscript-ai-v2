/**
 * Local development server for TikScript AI API
 * Run with: node server.js
 */

import express from 'express'
import cors from 'cors'
import generateHandler from './api/generate.js'

const app = express()
const PORT = 3001

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.post('/api/generate', generateHandler)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 API server running on http://localhost:${PORT}`)
  console.log(`📝 Make sure to set OPENROUTER_API_KEY in your .env file`)
})