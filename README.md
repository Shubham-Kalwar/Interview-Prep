# Interview Prep Platform 🚀

A comprehensive, production-ready interview preparation web application built with modern technologies to help developers master coding interviews at top tech companies.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)
![Prisma](https://img.shields.io/badge/Prisma-5.17-2D3748)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-316192)

## 🎯 Quick Links

- **[Deployment Guide](docs/DEPLOYMENT.md)** - Deploy to production
- **[Contributing](docs/CONTRIBUTING.md)** - How to contribute
- **[Architecture](docs/ARCHITECTURE.md)** - System architecture overview

## ✨ Features

### Core Functionality
- 🔐 **Authentication System**
  - Email/Password authentication
  - OAuth integration (Google, GitHub)
  - Secure session management with NextAuth.js

- 📚 **Problem Library**
  - 500+ curated coding problems
  - Multiple categories: DSA, System Design, Behavioral, Database
  - Difficulty levels: Easy, Medium, Hard
  - Company tags (FAANG and more)
  - Advanced filtering and search

- 💻 **Code Editor**
  - Monaco Editor integration
  - Multi-language support (JavaScript, Python, Java, C++, Go)
  - Syntax highlighting
  - Real-time code execution

- 📊 **Progress Tracking**
  - Detailed analytics dashboard
  - Submission history
  - Streak tracking
  - Performance metrics
  - Progress visualization

- 🎯 **User Experience**
  - Responsive design
  - Dark mode interface
  - Real-time notifications
  - Smooth animations
  - Intuitive navigation

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **UI Components:** Lucide React Icons
- **Editor:** Monaco Editor
- **State Management:** React Query
- **Animations:** Framer Motion

### Backend
- **API:** Next.js API Routes
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** NextAuth.js
- **Validation:** Zod

### DevOps & Tools
- **Package Manager:** npm/yarn/pnpm
- **Linting:** ESLint
- **Type Checking:** TypeScript

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database
- npm/yarn/pnpm package manager

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd interview-prep
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your configuration:
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/interview_prep"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-change-in-production"

# Optional OAuth Providers
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"
```

4. **Set up the database**
```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push

# (Optional) Open Prisma Studio to view/edit data
npm run db:studio
```

5. **Seed the database (optional)**
Create a seed script to populate with sample questions:
```bash
# Add your seed script
npm run db:seed
```

6. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
interview-prep/
├── app/                      # Next.js app directory
│   ├── api/                 # API routes
│   │   ├── auth/           # Authentication endpoints
│   │   ├── submissions/    # Code submission handling
│   │   ├── progress/       # User progress tracking
│   │   └── stats/          # Statistics and analytics
│   ├── auth/               # Authentication pages
│   ├── dashboard/          # User dashboard
│   ├── problems/           # Problem listing and detail
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   └── providers.tsx       # App providers
├── components/              # Reusable components
│   ├── DashboardNav.tsx
│   └── Sidebar.tsx
├── lib/                     # Utility libraries
│   ├── prisma.ts           # Prisma client
│   └── utils.ts            # Helper functions
├── prisma/                  # Database schema
│   └── schema.prisma
├── public/                  # Static assets
├── .env.example            # Environment variables template
├── next.config.mjs         # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 🔑 Key Features Breakdown

### 1. Authentication
- Secure user registration and login
- Password hashing with bcrypt
- JWT-based sessions
- OAuth integration for social login

### 2. Problem Management
- Browse and filter problems
- Search functionality
- Category and difficulty filtering
- Company-specific problem sets

### 3. Code Practice
- In-browser code editor
- Multiple programming languages
- Code execution simulation
- Submission tracking

### 4. Analytics Dashboard
- Problems solved counter
- Submission statistics
- Daily streak tracking
- Performance charts
- Recent activity feed

## 📊 Database Schema

### Main Entities
- **User**: User accounts and authentication
- **Question**: Coding problems
- **Submission**: Code submissions and results
- **UserProgress**: Track user's progress on problems
- **Streak**: Daily activity streaks

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Input validation with Zod
- SQL injection prevention with Prisma
- CSRF protection

## 🎨 UI/UX Features

- Responsive design for all devices
- Dark mode optimized
- Smooth animations
- Toast notifications
- Loading states
- Error handling

## 📈 Performance Optimizations

- Server-side rendering
- Static generation where applicable
- Image optimization
- Code splitting
- Database query optimization
- Caching strategies

## 🧪 Testing (To be implemented)

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:coverage
```

## 🚢 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Docker
```bash
# Build image
docker build -t interview-prep .

# Run container
docker run -p 3000:3000 interview-prep
```

## 🔧 Configuration

### Adding OAuth Providers
1. Register your app with the provider
2. Get client ID and secret
3. Add to `.env`
4. Update `authOptions` in NextAuth config

### Adding New Problem Categories
1. Update `Category` enum in `schema.prisma`
2. Run `npm run db:push`
3. Update UI filters

## 📝 API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/signin` - Sign in
- `POST /api/auth/signout` - Sign out

### Problems
- `GET /api/problems` - List problems
- `GET /api/problems/:id` - Get problem details

### Submissions
- `POST /api/submissions` - Submit code
- `GET /api/submissions` - Get user submissions

### Progress
- `POST /api/progress` - Update progress
- `GET /api/progress` - Get user progress

### Stats
- `GET /api/stats` - Get user statistics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ for interview preparation

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Prisma for the excellent ORM
- Monaco Editor team
- TailwindCSS community

## 📞 Support

For support, email support@interviewprep.com or open an issue in the repository.

---

**Happy Coding! 🚀**
