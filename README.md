# Prepwise - AI Mock Interview Platform

A full-stack web application for practicing job interviews with AI-powered voice agents. Built with Next.js 15, Firebase, Vapi AI, and Google Gemini.

## Features

- **Dark mode UI** - Mona Sans font, gradient backgrounds, responsive design
- **Authentication** - Firebase email/password sign-in and sign-up
- **Dashboard** - View your interviews with role, level, tech stack, and scores
- **Create Interview** - Form to configure role, level, type, tech stack, and question count
- **Voice Interview** - Vapi AI voice agent conducts the interview in real time
- **AI Feedback** - Gemini analyzes transcripts with scores across 5 categories
- **Retake** - Practice again and track improvement

## Tech Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui
- Firebase (Auth + Firestore)
- Vapi AI (voice agent)
- Google Gemini (question generation + feedback)
- Zod, dayjs, Sonner

## Getting Started

### Prerequisites

- Node.js 18+
- Firebase project
- Vapi account
- Google AI Studio API key

### Installation

1. Clone and install dependencies:

```bash
npm install
```

2. Copy the environment template and add your credentials:

```bash
cp .env.example .env.local
```

3. Fill in `.env.local` with your values:

- **Vapi**: Get from [vapi.ai](https://vapi.ai) dashboard
- **Google Gemini**: Get from [Google AI Studio](https://aistudio.google.com)
- **Firebase**: From Firebase Console > Project Settings
  - Client config: API Key, Auth Domain, Project ID, etc.
  - Admin: Create a service account and add Project ID, Client Email, Private Key

4. Set up Firestore:

- Create `interviews` and `feedback` collections (they will be created on first use)
- Create `users` collection for auth
- Add Firestore indexes if needed for queries

5. Run the development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Sign-in, sign-up
│   ├── (root)/          # Dashboard, create, interview, feedback
│   └── api/             # generate, feedback, user routes
├── components/
├── constants/
├── firebase/
├── lib/
├── types/
└── public/
```

## Environment Variables

See `.env.example` for the full list. Key variables:

- `NEXT_PUBLIC_VAPI_WEB_TOKEN` - Vapi web SDK token
- `NEXT_PUBLIC_VAPI_WORKFLOW_ID` - Optional, for voice-based interview creation
- `GOOGLE_GENERATIVE_AI_API_KEY` - Gemini API key
- Firebase client and admin credentials

## License

MIT
