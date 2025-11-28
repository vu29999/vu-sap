# Next.js 15 + TypeScript Project Setup

## 1️⃣ Initialize Next.js 15 + TypeScript Project

Run the following command to create a Next.js project with TypeScript:

```sh
npx create-next-app@latest
```

Navigate to the project directory:

```sh
cd my-next-app
```

## 2️⃣ Install Tailwind CSS v4

Install Tailwind CSS:

```sh
pnpm add tailwindcss @tailwindcss/postcss postcss
```

Create a **postcss.config.mjs** file in the project root:

📌 **postcss.config.mjs**

```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
export default config;
```

Add `@import` to `./src/app/globals.css` to import Tailwind CSS:

📌 **globals.css**

```css
@import "tailwindcss";
```

## 3️⃣ Configure SEO Common with Server-Side Rendering (SSR)

Create the **app/lib/seodata.ts** file to manage SEO data:

📌 **app/lib/seodata.ts**

```ts
interface SEOData {
  title: string;
  description: string;
}

export const seoData: Record<string, SEOData> = {
  home: {
    title: "Home - My Website",
    description: "Welcome to our website. Explore amazing content!",
  },
  about: {
    title: "About Us - My Website",
    description: "Learn more about our company and team.",
  },
  contact: {
    title: "Contact Us - My Website",
    description: "Get in touch with us for any inquiries.",
  },
};

export const getSEOData = (page: string): SEOData | null => {
  return seoData[page] || null;
};
```

### ✅ Apply Server-Side Rendering in Pages Router

Example in **app/pages.tsx**:

```ts
import { NextSeo } from "next-seo";
import { getSEOData } from "@/app/lib/seodata";

<NextSeo title={seo?.title} description={seo?.description} />;
```

## Project Structure

```
SAPJOY/
├── src/                          # Main source code
│   ├── env/                      # env folder
│   │   ├── development/          # env development
│   │   │   ├── .env.dev              # env file
│   │   ├── production/           # env production
│   │   │   ├── .env.prod              # env file
│   │   ├── staging/              # env staging
│   │   │   ├── .env.qa              # env file
│   │   ├── .env.example          # env example
│   ├── app/                      # Next.js App Router
│   │   ├── about-us/             # About Us page
│   │   ├── page.tsx              # Home page
│   │   ├── layout.tsx            # Main layout
│   │   └── favicon.ico           # Website icon
│   │
│   ├── components/               # UI Components and Layouts
│   │   ├── global/               # Global UI elements
│   │   ├── layout/               # Layout components
│   │   ├── ui/                   # Shared components
│   │   │   ├── button/           # Button components
│   │   │   ├── Container.tsx     # Container wrapper
│   │   │   └── Provider.tsx      # App providers wrapper
│   │   └── screen/               # Screen-specific components
│   │
│   ├── lib/                     # Utilities and Configurations
│   │   ├── axios.ts            # Axios instance and interceptors
│   │   ├── cookies.ts          # Cookie management
│   │   ├── seodata.ts          # SEO configurations
│   │   ├── firestore.ts        # Firestore utilities
│   │   └── firebase.ts         # Firebase configuration
│   │
│   ├── services/                # API Services
│   │   └── api/                # API endpoints implementation
│   │
│   ├── hooks/                   # Custom React Hooks
│   │   ├── useAuth.ts          # Authentication hook
│   │   └── useForm.ts          # Form handling hook
│   │
│   ├── store/                   # Redux Store
│   │   ├── slices/             # Redux Slices
│   │   │   ├── authSlice.ts   # Authentication state
│   │   │   └── uiSlice.ts     # UI state
│   │   ├── store.ts            # Store configuration
│   │   └── hooks.ts            # Redux hooks
│   │
│   └── types/                   # TypeScript Types
│       ├── auth.ts             # Authentication types
│       └── api.ts              # API types
│
├── public/                      # Static files
│   ├── images/                 # Image assets
│   └── fonts/                  # Font files
│
├── config/                      # Configuration files
│   ├── .env.local              # Environment variables
│   └── .env.example            # Example env file
│
└── project-root/
    ├── .gitignore              # Git ignore rules
    ├── .prettierrc             # Prettier configuration
    ├── README.md               # Project documentation
    ├── next.config.ts          # Next.js configuration
    ├── package.json            # Dependencies and scripts
    ├── postcss.config.mjs      # PostCSS configuration
    └── tsconfig.json           # TypeScript configuration
```

## 📁 Detailed Directory Structure Description

### 1. `src/app/`

- **Purpose**: Contains routing and pages following Next.js 13+ App Router structure
- **Key components**:
  - `page.tsx`: Entry point for each route
  - `layout.tsx`: Layout wrapper for pages
  - `loading.tsx`: Loading states
  - `error.tsx`: Error boundaries

### 2. `src/component/`

- **Purpose**: Manages all UI components
- **Structure**:
  - `global/`: Global components (Header, Footer, etc.)
  - `layout/`: Layout components (Grid, Flex containers)
  - `ui/` : Reusable shared components
  - `screen/`: Screen-specific components

### 3. `src/lib/`

- **Purpose**: Utilities and configurations
- **Key files**:
  - `axios.ts`: Axios configuration with interceptors
  - `firebase.ts`: Firebase initialization
  - `cookies.ts`: Cookie management utilities
  - `seodata.ts`: SEO configurations

### 4. `src/services/`

- **Purpose**: API communication logic
- **Organization**:
  - Each service corresponds to a logic domain
  - API endpoints implementation
  - Data transformation handling

### 5. `src/hooks/`

- **Purpose**: Custom React hooks
- **Examples**:
  - `useAuth`: Authentication logic
  - `useForm`: Form handling
  - `useApi`: API calls wrapper

### 6. `src/store/`

- **Purpose**: State management with Redux
- **Structure**:
  - `slices/`: Redux slices for each feature
  - `store.ts`: Redux store configuration
  - `hooks.ts`: Typed hooks for Redux

### 7. `src/types/`

- **Purpose**: TypeScript type definitions
- **Organization**:
  - Each file contains types for a specific domain
  - Shared types placed at root

### 8. `public/`

- **Purpose**: Static assets
- **Contents**:
  - Images
  - Fonts
  - Other static files

### 9. Root Configuration Files

- **Purpose**: Project configuration
- **Key files**:
  - `next.config.ts`: Next.js configuration
  - `tsconfig.json`: TypeScript configuration
  - `postcss.config.mjs`: PostCSS configuration
  - `.env.local`: Environment variables

### 10. `src/env`

- **Purpose**: env folder
- **Structure**:
  - `.env`: env file

## 🔍 Best Practices

1. **Component Organization**:
   - Atomic Design principles
   - Shared components in `components/ui`
   - Page-specific components in `screen/`

2. **State Management**:
   - Global state in Redux store
   - Local state with React hooks
   - Server state with React Query

3. **Type Safety**:
   - TypeScript strict mode enabled
   - Shared types in `types/`
   - Type inference when possible

4. **API Integration**:
   - Centralized API calls in `services/`
   - Unified error handling
   - Consistent data transformation

5. **Code Style**:
   - Prettier for formatting
   - ESLint for linting
   - Consistent naming conventions

## Format Git:

1. Commit message:
   - fix: ...
   - feature: ...
   - refactor: ....
   - docs: ...
   - style: ...
   - perf: ....
   - vendor: (add/remove package)
   - chore: (change text, ...)

2. Branch name:
   - feature: feature/{feature name}
   - hotfix: hotfix/{error name}
   - fix: fix/{bug name}
   - ...
