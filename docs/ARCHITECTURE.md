# System Architecture

## Overview
```
┌─────────────────────────────────────────────────────────────┐
│                      Interview Prep Platform                 │
│                     Full-Stack Architecture                  │
└─────────────────────────────────────────────────────────────┘
```

## High-Level Architecture

```
┌──────────────┐
│   Browser    │
│   Client     │
└──────┬───────┘
       │
       │ HTTPS
       │
┌──────▼────────────────────────────────────────────┐
│              Next.js 14 App Router                │
│  ┌─────────────────────────────────────────────┐  │
│  │         Frontend (React + TypeScript)       │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  │  │
│  │  │ Landing  │  │   Auth   │  │Dashboard │  │  │
│  │  │   Page   │  │  Pages   │  │  Pages   │  │  │
│  │  └──────────┘  └──────────┘  └──────────┘  │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  │  │
│  │  │ Problems │  │ Problem  │  │ Monaco   │  │  │
│  │  │   List   │  │  Detail  │  │  Editor  │  │  │
│  │  └──────────┘  └──────────┘  └──────────┘  │  │
│  └─────────────────────────────────────────────┘  │
│                                                     │
│  ┌─────────────────────────────────────────────┐  │
│  │          Backend (API Routes)               │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  │  │
│  │  │   Auth   │  │Submissions│ │ Progress │  │  │
│  │  │   API    │  │    API    │  │   API    │  │  │
│  │  └──────────┘  └──────────┘  └──────────┘  │  │
│  │  ┌──────────┐  ┌──────────┐                │  │
│  │  │  Stats   │  │Questions │                │  │
│  │  │   API    │  │   API    │                │  │
│  │  └──────────┘  └──────────┘                │  │
│  └─────────────────────────────────────────────┘  │
└───────────────────────┬───────────────────────────┘
                        │
                        │ Prisma ORM
                        │
┌───────────────────────▼───────────────────────────┐
│              PostgreSQL Database                  │
│  ┌─────────────────────────────────────────────┐  │
│  │                  Tables                     │  │
│  │  • User          • UserProgress            │  │
│  │  • Question      • Streak                  │  │
│  │  • Submission    • Account                 │  │
│  │  • Session       • VerificationToken       │  │
│  └─────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────┘
```

## Component Architecture

```
┌─────────────────────────────────────────────────────┐
│                  Component Tree                     │
└─────────────────────────────────────────────────────┘

App Layout (Root)
├── Providers
│   ├── SessionProvider (NextAuth)
│   └── QueryClientProvider (React Query)
│
├── Landing Page (/)
│   ├── Hero Section
│   ├── Features Section
│   ├── Stats Section
│   └── CTA Section
│
├── Auth Pages (/auth/*)
│   ├── SignIn Page
│   │   ├── Email/Password Form
│   │   └── OAuth Buttons
│   └── SignUp Page
│       └── Registration Form
│
└── Dashboard Layout (/dashboard/*)
    ├── DashboardNav
    │   ├── Logo
    │   ├── Navigation Links
    │   └── User Menu
    ├── Sidebar
    │   └── Menu Items
    └── Content Area
        ├── Dashboard Page
        │   ├── Stats Cards
        │   ├── Quick Actions
        │   └── Recent Activity
        │
        └── Problems Section
            ├── Problems List
            │   ├── Search Bar
            │   ├── Filters
            │   └── Problem Cards
            └── Problem Detail
                ├── Description Panel
                │   ├── Problem Info
                │   ├── Companies
                │   └── Tags
                └── Code Editor Panel
                    ├── Language Selector
                    ├── Monaco Editor
                    └── Action Buttons
```

## Data Flow

### Authentication Flow
```
User Input
    │
    ▼
SignIn/SignUp Form
    │
    ▼
NextAuth.js
    │
    ├──► Credentials Provider
    │    ├──► Validate Credentials
    │    ├──► Hash Password (bcrypt)
    │    └──► Query Database
    │
    ├──► Google OAuth
    │    └──► Redirect to Google
    │
    └──► GitHub OAuth
         └──► Redirect to GitHub
    │
    ▼
Create Session (JWT)
    │
    ▼
Return to Client
    │
    ▼
Redirect to Dashboard
```

### Code Submission Flow
```
User Writes Code
    │
    ▼
Click "Run Code"
    │
    ▼
POST /api/submissions
    │
    ├──► Validate Session
    ├──► Validate Input (Zod)
    └──► Process Submission
         │
         ├──► Save to Database
         │    └──► Submission Table
         │
         ├──► Update Progress
         │    └──► UserProgress Table
         │
         └──► Update Streak
              └──► Streak Table
    │
    ▼
Return Result
    │
    ▼
Update UI
    │
    ├──► Show Success/Error
    ├──► Update Submission History
    └──► Update Statistics
```

### Problem Loading Flow
```
Navigate to /problems
    │
    ▼
Server Component
    │
    ├──► Fetch Questions
    │    └──► Prisma Query
    │
    ├──► Fetch User Progress
    │    └──► Prisma Query
    │
    └──► Prepare Data
    │
    ▼
Render ProblemsClient
    │
    ├──► Display Problems
    ├──► Apply Filters
    └──► Handle Search
    │
    ▼
User Clicks Problem
    │
    ▼
Navigate to /problems/[id]
    │
    ├──► Fetch Question Details
    ├──► Fetch Submissions
    └──► Fetch User Progress
    │
    ▼
Render Problem Detail
    │
    ├──► Show Description
    └──► Load Code Editor
```

## Technology Stack Details

### Frontend Layer
```
┌─────────────────────────────────────┐
│         Frontend Stack              │
├─────────────────────────────────────┤
│ Framework:     Next.js 14           │
│ Language:      TypeScript 5.5       │
│ UI Library:    React 18             │
│ Styling:       TailwindCSS 3.4      │
│ Icons:         Lucide React         │
│ Editor:        Monaco Editor        │
│ Forms:         React Hook Form      │
│ Validation:    Zod                  │
│ State:         React Query          │
│ Animations:    Framer Motion        │
│ Notifications: React Hot Toast      │
└─────────────────────────────────────┘
```

### Backend Layer
```
┌─────────────────────────────────────┐
│          Backend Stack              │
├─────────────────────────────────────┤
│ Runtime:       Node.js              │
│ Framework:     Next.js API Routes   │
│ Authentication: NextAuth.js         │
│ Database ORM:  Prisma 5.17          │
│ Database:      PostgreSQL 16        │
│ Password Hash: bcryptjs             │
│ Validation:    Zod                  │
│ HTTP Client:   Axios                │
└─────────────────────────────────────┘
```

## Database Schema

```
┌──────────────┐      ┌───────────────┐
│     User     │──────│   Account     │
│              │ 1:N  │   (OAuth)     │
│ • id         │      │ • provider    │
│ • email      │      │ • token       │
│ • password   │      └───────────────┘
│ • name       │
└──────┬───────┘
       │ 1:N
       │
┌──────▼────────┐    ┌────────────────┐
│  Submission   │    │  UserProgress  │
│               │    │                │
│ • userId      │    │ • userId       │
│ • questionId  │    │ • questionId   │
│ • code        │    │ • status       │
│ • status      │    │ • attempts     │
│ • runtime     │    │ • notes        │
└───────────────┘    └────────────────┘
       │ N:1                │ N:1
       │                    │
┌──────▼────────────────────▼──┐
│         Question              │
│                               │
│ • id                          │
│ • title                       │
│ • description                 │
│ • difficulty                  │
│ • category                    │
│ • tags                        │
│ • companies                   │
│ • starterCode                 │
│ • solution                    │
└───────────────────────────────┘

┌──────────────┐
│    Streak    │
│              │
│ • userId     │ 1:1 with User
│ • current    │
│ • longest    │
│ • lastActive │
└──────────────┘
```

## Security Architecture

```
┌─────────────────────────────────────┐
│       Security Measures             │
├─────────────────────────────────────┤
│                                     │
│  Authentication                     │
│  ├─ JWT Sessions                    │
│  ├─ Password Hashing (bcrypt)       │
│  ├─ Secure Cookies                  │
│  └─ OAuth 2.0                       │
│                                     │
│  Authorization                      │
│  ├─ Session Validation              │
│  ├─ Protected API Routes            │
│  └─ User-specific Data Access       │
│                                     │
│  Data Protection                    │
│  ├─ Input Validation (Zod)          │
│  ├─ SQL Injection Prevention        │
│  │   (Prisma ORM)                   │
│  ├─ XSS Protection (React)          │
│  └─ CSRF Protection                 │
│                                     │
│  Environment Security               │
│  ├─ Environment Variables           │
│  ├─ Secrets Management              │
│  └─ HTTPS Enforcement               │
│                                     │
└─────────────────────────────────────┘
```

## Deployment Architecture

```
┌──────────────────────────────────────────────┐
│            Production Deployment             │
└──────────────────────────────────────────────┘

                  ┌─────────────┐
                  │   CDN       │
                  │  (Static)   │
                  └──────┬──────┘
                         │
┌────────────────────────▼─────────────────────┐
│              Load Balancer                   │
└────────────────────┬─────────────────────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
   ┌────▼───┐  ┌────▼───┐  ┌────▼───┐
   │ App    │  │ App    │  │ App    │
   │Instance│  │Instance│  │Instance│
   │  #1    │  │  #2    │  │  #3    │
   └────┬───┘  └────┬───┘  └────┬───┘
        │            │            │
        └────────────┼────────────┘
                     │
           ┌─────────▼──────────┐
           │  Database Cluster  │
           │    (PostgreSQL)    │
           │                    │
           │  ┌──────────────┐  │
           │  │   Primary    │  │
           │  └──────┬───────┘  │
           │         │          │
           │  ┌──────▼───────┐  │
           │  │   Replica    │  │
           │  └──────────────┘  │
           └────────────────────┘
```

## File Structure Deep Dive

```
interview-prep/
│
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth route group
│   │   ├── signin/
│   │   └── signup/
│   │
│   ├── api/                      # API Routes
│   │   ├── auth/
│   │   │   ├── [...nextauth]/   # NextAuth endpoint
│   │   │   └── register/        # Registration
│   │   ├── submissions/         # Code submissions
│   │   ├── progress/            # User progress
│   │   ├── stats/               # Statistics
│   │   └── questions/           # Question CRUD
│   │
│   ├── dashboard/               # Dashboard pages
│   │   ├── layout.tsx           # Dashboard layout
│   │   ├── page.tsx             # Main dashboard
│   │   ├── progress/            # Progress page
│   │   └── settings/            # Settings page
│   │
│   ├── problems/                # Problems section
│   │   ├── [id]/                # Problem detail
│   │   │   ├── page.tsx
│   │   │   └── ProblemDetail.tsx
│   │   ├── page.tsx             # Problems list
│   │   └── ProblemsClient.tsx   # Client component
│   │
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Landing page
│   ├── providers.tsx            # App providers
│   └── globals.css              # Global styles
│
├── components/                   # Reusable components
│   ├── DashboardNav.tsx
│   ├── Sidebar.tsx
│   ├── ProblemCard.tsx
│   └── ...
│
├── lib/                         # Utilities
│   ├── prisma.ts               # Prisma client
│   ├── utils.ts                # Helper functions
│   └── validators.ts           # Zod schemas
│
├── prisma/                     # Database
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Seed data
│
├── types/                      # TypeScript types
│   └── next-auth.d.ts         # NextAuth types
│
├── public/                     # Static files
│
├── .env.example               # Environment template
├── docker-compose.yml         # Docker config
├── Dockerfile                 # Docker image
├── next.config.mjs           # Next.js config
├── tailwind.config.ts        # Tailwind config
├── tsconfig.json             # TypeScript config
└── package.json              # Dependencies
```

## Performance Optimizations

```
┌─────────────────────────────────────┐
│     Performance Features            │
├─────────────────────────────────────┤
│                                     │
│  Next.js Optimizations              │
│  ├─ Server Components               │
│  ├─ Static Generation               │
│  ├─ Image Optimization              │
│  ├─ Code Splitting                  │
│  └─ Lazy Loading                    │
│                                     │
│  Database Optimizations             │
│  ├─ Indexed Queries                 │
│  ├─ Query Optimization              │
│  ├─ Connection Pooling              │
│  └─ Efficient Relations             │
│                                     │
│  Caching Strategy                   │
│  ├─ React Query Cache               │
│  ├─ Next.js Cache                   │
│  └─ Database Query Cache            │
│                                     │
│  Asset Optimization                 │
│  ├─ CSS Purging                     │
│  ├─ Bundle Minimization             │
│  └─ Tree Shaking                    │
│                                     │
└─────────────────────────────────────┘
```

## Scalability Considerations

```
Future Scaling Options:

┌──────────────────────────────────────┐
│     Horizontal Scaling               │
│  • Multiple app instances            │
│  • Load balancing                    │
│  • Session sharing (Redis)           │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│     Database Scaling                 │
│  • Read replicas                     │
│  • Connection pooling                │
│  • Database sharding                 │
│  • Caching layer (Redis)             │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│     CDN & Edge                       │
│  • Static assets on CDN              │
│  • Edge functions                    │
│  • Geographic distribution           │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│     Microservices (Future)           │
│  • Code execution service            │
│  • Analytics service                 │
│  • Notification service              │
└──────────────────────────────────────┘
```

---

**This architecture supports:**
- ✅ Thousands of concurrent users
- ✅ Fast page loads (<2s)
- ✅ Secure authentication
- ✅ Real-time updates
- ✅ Scalable infrastructure
- ✅ Easy maintenance
