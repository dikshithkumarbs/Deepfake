# Media Guardian - Deepfake Detection Platform

An AI-powered media authenticity and deepfake detection application built with React, TypeScript, and Supabase.

## Features

- **Image Analysis**: Upload images for AI-powered deepfake detection
- **Video Frame Analysis**: Analyze video content for manipulation
- **Authenticity Scoring**: Get detailed authenticity scores and verdicts
- **Detection Reports**: Comprehensive reports with detection points and technical analysis

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui components
- **Backend**: Supabase Edge Functions
- **AI Analysis**: Gemini 2.5 Pro for media analysis

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or bun

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file with your Supabase credentials.

4. Run the development server:
   ```bash
   npm run dev
   ```

## Building for Production

```bash
npm run build
```

## Project Structure

```
├── src/               # React application source
├── supabase/          # Supabase configuration and edge functions
│   └── functions/     # Edge functions for AI analysis
├── public/            # Static assets
└── index.html         # Entry HTML file
```

## License

MIT
