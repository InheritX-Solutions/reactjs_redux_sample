# Enterprise Todo Dashboard

A production-style React 18 + TypeScript application refactored from legacy CRA + classic Redux into a scalable, feature-based architecture.

## Overview

This project demonstrates enterprise frontend standards in a practical Todo app:

- Vite-based modern build system
- Redux Toolkit with typed slices/selectors/hooks
- Route-level layouts and protected routing
- React Hook Form + Zod validation
- Centralized HTTP client and storage abstractions
- Reusable UI primitives and clean module boundaries

## Features

- Authentication flow (login/logout, token persistence, route protection)
- Todo CRUD (create, edit, delete, toggle complete)
- Search + status filter + pagination
- Loading, empty, and error states
- Lazy-loaded pages
- Global error boundary support

### Demo Credentials

- Username: `admin`
- Password: `admin123`

## Tech Stack

- React 18
- TypeScript
- Vite
- Redux Toolkit + React Redux
- React Router DOM v6
- React Hook Form
- Zod
- Axios
- SCSS
- ESLint + Prettier
- Husky + lint-staged + Commitlint

## Getting Started

### Prerequisites

- Node.js 18+
- npm 10+

### Installation

```bash
npm install
cp .env.example .env
npm run dev
```

The app will run on `http://localhost:5173`.

## Environment Variables

Create `.env` from `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:3001/api
```

## Available Scripts

- `npm run dev` - start development server
- `npm run build` - type-check and production build
- `npm run preview` - preview production build
- `npm run lint` - run ESLint
- `npm run format` - run Prettier
- `npm run commitlint` - validate commit message format

## Project Structure

```text
src/
├── app/
│   ├── layouts/            # auth/dashboard layouts
│   ├── providers/          # provider composition + error boundary
│   ├── router/             # route config + lazy loading
│   └── store/              # RTK store + typed hooks
├── assets/
│   └── styles/             # global styles
├── components/
│   ├── forms/              # shared form wrappers
│   └── ui/                 # reusable UI components
├── config/                 # environment config
├── constants/              # app constants
├── features/
│   ├── auth/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── slice/
│   │   ├── types/
│   │   └── validation/
│   └── todos/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── services/
│       ├── slice/
│       ├── types/
│       └── validation/
├── lib/
├── routes/
├── services/
│   ├── http/
│   └── storage/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

## Architecture Decisions

### Redux Modernization

- `createSlice` replaces legacy action/reducer boilerplate.
- `createAsyncThunk` standardizes async lifecycle handling.
- Feature-level state ownership improves modularity.
- Memoized selectors reduce unnecessary rerenders.
- Typed hooks (`useAppDispatch`, `useAppSelector`) improve safety and DX.

### Routing Strategy

- Route layouts separate auth shell from dashboard shell.
- `ProtectedRoute` centralizes access control logic.
- Lazy-loaded pages improve initial load performance.
- Route constants reduce hardcoded-string drift.

### API & Service Architecture

- `services/http/client.ts` centralizes Axios setup/interceptors.
- Request interceptor injects auth token.
- Response interceptor normalizes error shape.
- Feature services isolate business logic from view components.
- Storage adapters isolate persistence concerns.

### Forms and Validation

- React Hook Form provides efficient form state management.
- Zod schemas keep validation declarative and reusable.
- Schema types infer directly into form contracts.

## Authentication Flow

1. User submits login form.
2. Zod validates payload.
3. Auth thunk calls auth service.
4. Token is persisted in storage abstraction.
5. Auth slice updates `token` and `user`.
6. Protected routes allow/deny access based on auth state.

## Todo Flow

1. Todos load through async thunk on page entry.
2. Selectors derive filtered and paginated lists.
3. Create/update/delete actions dispatch thunks.
4. Slice updates state via fulfilled/rejected handlers.
5. UI reflects loading, empty, and error states.

## Why This Structure Scales

- Clear separation of app shell, domain logic, and shared systems
- Feature folders support parallel team development
- Reduced coupling between UI and infrastructure concerns
- Predictable conventions improve onboarding speed
- Strong typing reduces runtime defects during refactors

## Performance Notes

- Route-level code splitting with `lazy` + `Suspense`
- Memoized selectors for filtered/paginated todo views
- Efficient form rendering with React Hook Form
- Limited rerenders through scoped state subscriptions

## Code Quality and Git Standards

- ESLint and Prettier enforce consistency
- Husky + lint-staged run checks before commit
- Commitlint ensures conventional commit messages

## Deployment

1. Build the app:
   ```bash
   npm run build
   ```
2. Deploy `dist/` to a static host (Netlify, Vercel, S3+CloudFront, Nginx)
3. Configure `VITE_API_BASE_URL` for each environment
4. Enable SPA fallback routing on server/CDN

## Future Improvements

- Integrate real backend APIs for auth and todos
- Add optimistic updates and request cancellation
- Add toast notifications and skeleton loaders
- Add automated test suites (unit/integration/e2e)
- Add dark mode and design token system

---

## 👨‍💻 Author

Built with ❤️ by a Bansi Borad

---

<div align="center">
  <strong>⭐ Star this repository if you found it helpful!</strong>
</div>
