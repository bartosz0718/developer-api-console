# Zama API Console - Developer Dashboard

A mock developer-facing API management console built with Next.js, TypeScript, shadcn/ui, and TanStack Query patterns.

## Features

- **Authentication**: Emulated OAuth-style login with localStorage token management
- **API Key Management**: Create, regenerate, and revoke API keys with secure masking
- **Usage Analytics**: Interactive charts showing request volume and error rates
- **Documentation**: Getting started guide with code examples in multiple languages
- **Feature Flags**: Toggle experimental features (dark mode, beta analytics)
- **Responsive Design**: Mobile-friendly dashboard with sidebar navigation

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **State Management**: React hooks + localStorage
- **Data Visualization**: Recharts for analytics
- **Icons**: Lucide React
- **Testing**: Playwright E2E tests
- **TypeScript**: Full type safety

## Getting Started

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Run development server:
   \`\`\`bash
   npm run dev
   \`\`\`

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Demo Credentials

Sign in with any name and email:
- Name: `Demo User`
- Email: `demo@example.com`

## Project Structure

\`\`\`
├── app/
│   ├── layout.tsx          # Root layout with provider
│   ├── globals.css         # Design tokens and Tailwind config
│   ├── dashboard/          # Overview page
│   ├── api-keys/           # API key management
│   ├── usage/              # Analytics dashboard
│   ├── docs/               # Documentation
│   └── settings/           # Settings & feature flags
├── components/
│   ├── layout-provider.tsx # Auth provider wrapper
│   ├── dashboard-layout.tsx # Main layout with sidebar
│   ├── pages/              # Page-specific components
│   ├── stat-card.tsx       # Dashboard stat component
│   └── ui/                 # shadcn/ui components
├── lib/
│   ├── auth.ts            # Mock authentication
│   ├── api-keys.ts        # API key utilities
│   ├── usage-data.ts      # Synthetic analytics data
│   └── feature-flags.ts   # Feature flag management
└── tests/
    └── e2e/               # Playwright tests
\`\`\`

## Key Implementation Details

### Authentication
- Tokens stored in localStorage with expiry timestamps
- Emulated OIDC-style flow without external auth provider
- Token validation on app load

### API Keys
- Keys masked as `sk_live_****xxxx` for security
- Full key shown only on creation
- Support for create, regenerate, and revoke operations
- Persistent storage in localStorage

### Usage Analytics
- Synthetic data generated for 30 days of history
- Aggregated by date with request/error metrics
- Time range filter (7/30 days)
- Line and bar charts using Recharts

### Feature Flags
- Enable/disable features for UI testing
- Persistent state in localStorage
- Examples: dark mode enhancements, beta features

## E2E Tests

Run Playwright tests:
\`\`\`bash
npm run test:e2e        # Headless mode
npm run test:e2e:ui    # Interactive UI mode
\`\`\`

Tests cover:
- Sign in/logout flow
- API key CRUD operations
- Usage analytics charts
- Navigation between pages

## Design Decisions

### State Management
Used React hooks + localStorage instead of complex state libraries to keep the project lightweight. In production, would consider TanStack Query + React Context for server state and client cache.

### Synthetic Data
All usage data is generated client-side using predictable patterns. In production, would fetch from actual backend API.

### Feature Flags
Implemented as simple toggles in settings. In production, would use LaunchDarkly or similar service for targeted rollouts.

### Component Architecture
Followed shadcn/ui patterns with composition. Kept components focused on single responsibilities.

## If I Had More Time

1. **Server Actions**: Implement actual API routes using Next.js 15 API routes for data persistence
2. **Real Authentication**: Integrate Supabase Auth or similar for production-ready auth
3. **Database**: Add PostgreSQL (Neon) for persistent storage of keys and usage data
4. **Advanced Analytics**: Real-time dashboards with WebSocket updates
5. **API Rate Limiting**: Mock rate limiting logic with visual indicators
6. **Webhook Management**: Add webhook creation and testing UI
7. **Team Collaboration**: Support for multiple users and team permissions
8. **Advanced Testing**: Add unit tests for utilities and integration tests

## AI Tool Usage

- **Code Generation**: Claude AI for initial component scaffolding and utility functions
- **Testing**: AI-assisted test case generation for E2E scenarios
- **Documentation**: AI helped structure markdown and API reference examples

The AI tools significantly accelerated development of boilerplate code and test cases, allowing focus on architecture and UX decisions.

## Deployment

Deploy to Vercel:
\`\`\`bash
vercel deploy
\`\`\`

The app is fully static with client-side state, so it works on any static hosting platform.

## License

MIT
