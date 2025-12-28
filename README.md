# 🛡️ DeepScan - AI-Powered Deepfake Detection Platform

[![Live Demo](https://img.shields.io/badge/demo-live-success)](https://deep-dk.vercel.app/)
[![Vercel](https://img.shields.io/badge/deployed%20on-vercel-black)](https://vercel.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61dafb)](https://reactjs.org/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

> An advanced AI-powered web application for detecting deepfakes and AI-generated content in images and videos. Built with cutting-edge technology to help verify media authenticity in the age of generative AI.

**🌐 Live Demo:** [https://deep-dk.vercel.app/](https://deep-dk.vercel.app/)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Demo](#-demo)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [API Integration](#-api-integration)
- [Development](#-development)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🎯 Core Functionality
- **Multi-Format Support**: Analyze both images and videos for deepfake detection
- **AI-Powered Analysis**: Leverages Google Gemini 2.5 Pro for advanced media analysis
- **Real-Time Detection**: Upload and analyze media files instantly
- **URL Support**: Analyze media from external URLs without downloading

### 📊 Advanced Detection
- **Authenticity Scoring**: Get detailed percentage-based authenticity scores (0-100%)
- **Verdict Classification**: Clear verdicts (Authentic, Likely Fake, AI-Generated, Manipulated)
- **Detection Points**: Detailed breakdown of suspicious areas and artifacts
- **Technical Analysis**: In-depth analysis of:
  - Facial feature inconsistencies
  - Lighting and shadow anomalies
  - Background artifacts
  - Digital manipulation signatures
  - Temporal consistency (for videos)
  - Metadata analysis

### 🎨 User Experience
- **Modern UI/UX**: Beautiful, responsive design with glassmorphism effects
- **Dark/Light Mode**: Full theme support for comfortable viewing
- **Heatmap Visualization**: Visual overlay showing detected manipulation areas
- **Drag & Drop**: Easy file upload with drag-and-drop support
- **Result Caching**: Smart caching system for faster repeat analyses
- **Mobile Responsive**: Fully optimized for all device sizes

### 🔧 Technical Features
- **Image Compression**: Automatic compression for large files to optimize performance
- **Video Frame Extraction**: Smart extraction of representative frames from videos
- **Fallback Configuration**: Redundant API configuration for reliability
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Performance Optimized**: Fast loading times and smooth animations

---

## 🚀 Tech Stack

### Frontend
- **Framework**: [React 18.3](https://reactjs.org/) with TypeScript
- **Build Tool**: [Vite 5.4](https://vitejs.dev/) for lightning-fast development
- **Styling**: 
  - [Tailwind CSS 3.4](https://tailwindcss.com/) - Utility-first CSS
  - Custom gradients and glassmorphism effects
- **UI Components**: 
  - [shadcn/ui](https://ui.shadcn.com/) - Beautiful, accessible components
  - [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible primitives
- **Icons**: [Lucide React](https://lucide.dev/) - Beautiful icon library
- **State Management**: React Hooks (useState, useCallback)
- **Routing**: [React Router DOM 6.30](https://reactrouter.com/)

### Backend & Services
- **Backend**: [Supabase](https://supabase.com/) - Open source Firebase alternative
- **Edge Functions**: Serverless functions for media analysis
- **AI Model**: Google Gemini 2.5 Pro for deepfake detection
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth (ready to integrate)

### Development Tools
- **Language**: TypeScript 5.8
- **Linting**: ESLint 9.32 with React plugins
- **Package Manager**: npm/pnpm/yarn/bun
- **Version Control**: Git & GitHub
- **Deployment**: Vercel

---

## 🎥 Demo

Visit the live application: **[https://deep-dk.vercel.app/](https://deep-dk.vercel.app/)**

### How It Works:
1. **Upload Media** - Drag & drop or select an image/video file
2. **Analyze** - Click the analyze button to start AI detection
3. **Review Results** - Get detailed analysis with authenticity score and detection points
4. **Inspect Details** - View technical analysis and toggle heatmap overlay

---

## 📥 Installation

### Prerequisites
- Node.js 18.x or higher
- npm, pnpm, yarn, or bun package manager
- A Supabase account (free tier available)

### Step 1: Clone the Repository
```bash
git clone https://github.com/dikshithkumarbs/Deepfake.git
cd Deepfake
```

### Step 2: Install Dependencies
```bash
# Using npm
npm install

# Using pnpm
pnpm install

# Using yarn
yarn install

# Using bun
bun install
```

### Step 3: Set Up Environment Variables
Create a `.env` file in the root directory:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Fallback Configuration (Optional)
VITE_FALLBACK_SUPABASE_URL=your_fallback_url
VITE_FALLBACK_SUPABASE_KEY=your_fallback_key
```

See [Environment Variables](#-environment-variables) section for details.

### Step 4: Run Development Server
```bash
npm run dev
```

The application will open at `http://localhost:5173`

---

## 🔐 Environment Variables

### Required Variables

| Variable | Description | How to Get |
|----------|-------------|------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | Supabase Dashboard → Settings → API → Project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Supabase Dashboard → Settings → API → Project API keys |

### Optional Variables

| Variable | Description |
|----------|-------------|
| `VITE_FALLBACK_SUPABASE_URL` | Backup Supabase URL for redundancy |
| `VITE_FALLBACK_SUPABASE_KEY` | Backup Supabase key |

### Getting Supabase Credentials

1. Go to [supabase.com](https://supabase.com/) and create a free account
2. Create a new project
3. Navigate to **Settings** → **API**
4. Copy your **Project URL** and **anon/public key**
5. Paste them into your `.env` file

---

## 💻 Usage

### Basic Workflow

1. **Start the Application**
   ```bash
   npm run dev
   ```

2. **Upload Media**
   - Click the upload area or drag & drop a file
   - Supported formats: JPG, PNG, WebP, MP4, MOV, AVI
   - Or paste a media URL

3. **Analyze**
   - Click "Analyze for Deepfakes" button
   - Wait for AI analysis (typically 5-15 seconds)

4. **Review Results**
   - View authenticity score (0-100%)
   - Check verdict classification
   - Read detection points
   - Inspect technical analysis
   - Toggle heatmap overlay

### Demo Mode

For testing without API calls, enable demo mode in `src/pages/Index.tsx`:
```typescript
const USE_DEMO_MODE = true; // Set to true for instant demo results
```

---

## 📁 Project Structure

```
Deepfake/
├── public/                      # Static assets
├── src/
│   ├── components/              # React components
│   │   ├── deepscan/           # Main feature components
│   │   │   ├── Header.tsx      # Application header
│   │   │   ├── MediaUpload.tsx # File upload component
│   │   │   ├── MediaPreview.tsx # Media display with heatmap
│   │   │   ├── DetectionReport.tsx # Analysis results display
│   │   │   ├── ConfidenceMeter.tsx # Authenticity score gauge
│   │   │   └── HeatmapOverlay.tsx  # Detection heatmap
│   │   └── ui/                 # shadcn/ui components (50+ components)
│   ├── hooks/                  # Custom React hooks
│   ├── integrations/
│   │   └── supabase/           # Supabase client & types
│   ├── lib/
│   │   ├── utils.ts            # Utility functions
│   │   └── fallback-config.ts  # Fallback API configuration
│   ├── pages/
│   │   └── Index.tsx           # Main application page
│   ├── services/
│   │   └── analysisService.ts  # Media analysis API service
│   ├── types/
│   │   └── analysis.ts         # TypeScript type definitions
│   ├── App.tsx                 # Root component
│   ├── main.tsx               # Application entry point
│   └── index.css              # Global styles & animations
├── supabase/
│   ├── config.toml            # Supabase configuration
│   └── functions/
│       └── analyze-media/     # Edge function for AI analysis
│           └── index.ts
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── components.json            # shadcn/ui configuration
├── package.json              # Dependencies & scripts
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite build configuration
└── README.md                 # This file
```

---

## 🔌 API Integration

### Supabase Edge Function

The application uses a Supabase Edge Function for media analysis:

**Endpoint**: `analyze-media`

**Request Format**:
```typescript
{
  imageData: string,  // Base64 encoded image
  mediaType: 'image' | 'video'
}
```

**Response Format**:
```typescript
{
  authenticityScore: number,      // 0-100
  verdict: 'authentic' | 'likely_fake' | 'ai_generated' | 'manipulated',
  detectionType: string,
  cyberNewsBrief: string,
  imageDescription: string,
  detectionPoints: Array<{
    severity: 'high' | 'medium' | 'low',
    area: string,
    description: string
  }>,
  technicalAnalysis: {
    facial: { status: string, description: string },
    lighting: { status: string, description: string },
    background: { status: string, description: string },
    artifacts: { status: string, description: string },
    temporal: { status: string, description: string },
    metadata: { status: string, description: string }
  }
}
```

---

## 🛠️ Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Build for development (with dev mode enabled)
npm run build:dev

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

### Key Development Files

- **`src/pages/Index.tsx`** - Main application logic and state management
- **`src/services/analysisService.ts`** - API communication layer
- **`src/lib/fallback-config.ts`** - Fallback API configuration
- **`tailwind.config.ts`** - Custom design system configuration

### Customization

#### Modify Colors & Theme
Edit `tailwind.config.ts` to customize the color scheme and design tokens.

#### Add New Components
```bash
npx shadcn-ui@latest add [component-name]
```

#### Adjust Analysis Logic
Modify `src/pages/Index.tsx` and `src/services/analysisService.ts`.

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   ```bash
   # Install Vercel CLI
   npm i -g vercel

   # Deploy
   vercel --prod
   ```

3. **Add Environment Variables**
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add all required environment variables from your `.env` file
   - Redeploy after adding variables

### Deploy to Other Platforms

The application can be deployed to any static hosting platform:
- **Netlify**: Connect GitHub repo and deploy
- **Cloudflare Pages**: Connect GitHub and configure build
- **AWS Amplify**: Import from GitHub

**Build Command**: `npm run build`  
**Output Directory**: `dist`

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Maintain consistent code formatting
- Add comments for complex logic
- Test thoroughly before submitting

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 🙏 Acknowledgments

- **Google Gemini** for AI analysis capabilities
- **Supabase** for backend infrastructure
- **shadcn/ui** for beautiful UI components
- **Vercel** for seamless deployment

---

## 📧 Contact

**Developer**: Dikshith Kumar BS  
**GitHub**: [@dikshithkumarbs](https://github.com/dikshithkumarbs)  
**Live Demo**: [https://deep-dk.vercel.app/](https://deep-dk.vercel.app/)

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

**Built with ❤️ using React, TypeScript, and AI**

[Report Bug](https://github.com/dikshithkumarbs/Deepfake/issues) · [Request Feature](https://github.com/dikshithkumarbs/Deepfake/issues)

</div>
