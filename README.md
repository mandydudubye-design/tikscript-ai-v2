# TikScript AI v2

AI-powered TikTok script generator with real AI integration via OpenRouter.

## Features

- 🤖 Real AI-generated scripts (not templates!)
- 🎯 Multiple categories and styles
- ⚡ Fast generation (5-10 seconds)
- 💰 Simple pricing ($9/mo)
- 📱 Mobile-friendly UI

## Tech Stack

- **Frontend:** React + Vite + Tailwind CSS
- **AI:** OpenRouter API (multiple models)
- **Payments:** Stripe
- **Deployment:** Vercel / Netlify

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your API keys
```

3. Run development server:
```bash
npm run dev
```

4. Open http://localhost:3000

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENROUTER_API_KEY` | Your OpenRouter API key | Yes |
| `SITE_URL` | Your site URL | No |
| `STRIPE_PUBLIC_KEY` | Stripe publishable key | For payments |
| `STRIPE_SECRET_KEY` | Stripe secret key | For payments |

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Netlify

1. Push to GitHub
2. Import project in Netlify
3. Add environment variables
4. Set build command: `npm run build`
5. Set publish directory: `dist`

## Model Selection

The app automatically selects the best model based on script complexity:

- **Simple** (15-30 sec): `google/gemma-7b-it` - Fast and cheap
- **Medium** (30-60 sec): `anthropic/claude-3-haiku` - Best balance
- **Complex** (60+ sec): `anthropic/claude-3.5-sonnet` - Highest quality

## License

MIT