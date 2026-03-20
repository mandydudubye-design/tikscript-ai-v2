/**
 * TikScript AI - Script Generation API
 * Uses OpenRouter to access multiple AI models
 */

// Model selection based on complexity
const MODELS = {
  simple: 'google/gemma-7b-it',        // Fast, cheap for simple scripts
  medium: 'anthropic/claude-3-haiku',   // Good balance
  complex: 'anthropic/claude-3.5-sonnet', // Best quality
}

// Build the prompt based on user input
function buildPrompt(data) {
  const { category, duration, style, topic, audience, extraContext } = data

  const categoryNames = {
    lifestyle: 'Lifestyle & Daily Life',
    beauty: 'Beauty & Skincare',
    fitness: 'Fitness & Health',
    food: 'Food & Cooking',
    education: 'Education & Knowledge',
    comedy: 'Comedy & Entertainment',
    business: 'Business & Entrepreneurship',
    tech: 'Tech & Gaming',
  }

  const styleDescriptions = {
    casual: 'friendly, conversational, like talking to a friend',
    energetic: 'high energy, exciting, fast-paced',
    professional: 'polished, authoritative, trustworthy',
    funny: 'humorous, witty, with jokes and puns',
    storytelling: 'narrative-driven, emotional journey',
  }

  return `You are an expert TikTok scriptwriter. Create a viral ${duration}-second TikTok script about: "${topic}"

Context:
- Category: ${categoryNames[category] || 'General'}
- Style: ${styleDescriptions[style]}
- Target Audience: ${audience || 'General TikTok audience'}
${extraContext ? `- Additional Notes: ${extraContext}` : ''}

Requirements:
1. Start with a STRONG HOOK (first 1-2 seconds) that stops the scroll
2. Keep sentences short and punchy (TikTok style)
3. Include clear visual cues in [brackets]
4. End with a compelling CTA (follow, like, comment, or share)
5. Total reading time should be about ${duration} seconds

Format your response as:

🎬 HOOK (2 sec)
[Visual: ...]
Your opening line here...

📺 MAIN CONTENT
[Visual: ...]
Your key points...

🎯 CTA (3 sec)
[Visual: ...]
Your call to action...

---
📊 Estimated duration: ${duration} seconds
💡 Performance tip: One specific tip for this script

Now write the script:`
}

// Determine complexity based on input
function getComplexity(data) {
  const { duration, extraContext, topic } = data
  
  // Complex if longer duration or detailed context
  if (parseInt(duration) >= 60 || (extraContext && extraContext.length > 50)) {
    return 'complex'
  }
  if (parseInt(duration) >= 30) {
    return 'medium'
  }
  return 'simple'
}

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const data = req.body
    
    // Validate input
    if (!data.topic || !data.topic.trim()) {
      return res.status(400).json({ error: 'Topic is required' })
    }

    // Get API key from environment
    const apiKey = process.env.OPENROUTER_API_KEY
    if (!apiKey) {
      return res.status(500).json({ error: 'API key not configured' })
    }

    // Select model based on complexity
    const complexity = getComplexity(data)
    const model = MODELS[complexity]

    // Build prompt
    const prompt = buildPrompt(data)

    // Call OpenRouter API
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.SITE_URL || 'https://tikscript.ai',
        'X-Title': 'TikScript AI',
      },
      body: JSON.stringify({
        model: model,
        messages: [
          {
            role: 'system',
            content: 'You are a professional TikTok scriptwriter who creates viral, engaging content. Your scripts are concise, impactful, and optimized for the TikTok algorithm.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.8, // Creative but not too random
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error('OpenRouter error:', errorData)
      return res.status(response.status).json({ 
        error: errorData.error?.message || 'Failed to generate script' 
      })
    }

    const result = await response.json()
    const script = result.choices?.[0]?.message?.content

    if (!script) {
      return res.status(500).json({ error: 'No script generated' })
    }

    // Return success
    return res.status(200).json({
      success: true,
      script: script,
      model: model.split('/').pop(), // Just show model name
      complexity: complexity,
    })

  } catch (error) {
    console.error('Generation error:', error)
    return res.status(500).json({ error: 'Failed to generate script' })
  }
}