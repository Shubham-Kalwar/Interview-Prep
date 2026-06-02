# 🚀 Getting Started - Quick Commands

## First Time Setup (Run these commands in order)

### 1. Install Node Modules
```powershell
npm install
```
⏱️ **Time:** 2-3 minutes  
📦 **Installs:** Next.js, React, Prisma, TailwindCSS, and all dependencies

---

### 2. Create Environment File
```powershell
copy .env.example .env
```
📝 **Creates:** Local environment configuration file

---

### 3. Generate Secure Secret
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
🔐 **Generates:** 64-character secret for NextAuth  
📋 **Action:** Copy the output and add to `.env` as `NEXTAUTH_SECRET`

---

### 4. Edit .env File
Open `.env` and update:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/interview_prep"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="paste-your-generated-secret-here"
```
✏️ **Required:** Database URL and NextAuth secret

---

### 5. Start Database (Option A: Docker)
```powershell
docker-compose up -d postgres
```
🐳 **Starts:** PostgreSQL in Docker container  
✅ **Easiest option if you have Docker**

---

### 5. Start Database (Option B: Local PostgreSQL)
If you have PostgreSQL installed locally:
```powershell
# Make sure PostgreSQL is running
# Create database: interview_prep
```
💻 **Alternative:** Use your local PostgreSQL installation

---

### 6. Generate Prisma Client
```powershell
npm run db:generate
```
🔧 **Generates:** TypeScript types for database  
⏱️ **Time:** 10-15 seconds

---

### 7. Create Database Tables
```powershell
npm run db:push
```
📊 **Creates:** All database tables from schema  
⏱️ **Time:** 5-10 seconds

---

### 8. Seed Sample Data
```powershell
npm run db:seed
```
🌱 **Adds:** Demo user + 8 sample coding problems  
📧 **Demo Login:** demo@example.com / demo123456

---

### 9. Start Development Server
```powershell
npm run dev
```
🎯 **Starts:** Application on http://localhost:3000  
🔥 **Hot Reload:** Enabled for instant updates

---

### 10. Open Browser
Navigate to: **http://localhost:3000**

---

## ✅ Verification Checklist

After setup, verify these work:

- [ ] Landing page loads
- [ ] Can click "Sign In"
- [ ] Can sign in with demo account (demo@example.com / demo123456)
- [ ] Dashboard shows with stats
- [ ] Can navigate to "Problems"
- [ ] Problems list displays
- [ ] Can click on a problem
- [ ] Code editor loads
- [ ] Can type code in editor
- [ ] Can submit code
- [ ] Submission appears in history

---

## 🛠️ Useful Development Commands

### Database Commands
```powershell
# View database in GUI
npm run db:studio

# Generate Prisma client after schema changes
npm run db:generate

# Push schema changes to database
npm run db:push

# Create a new migration
npm run db:migrate

# Reset database (⚠️ deletes all data)
npx prisma migrate reset
```

### Application Commands
```powershell
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

### Docker Commands
```powershell
# Start all services (app + database)
docker-compose up -d

# Start only database
docker-compose up -d postgres

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Restart services
docker-compose restart
```

---

## 🔧 Troubleshooting

### Problem: Port 3000 already in use
```powershell
# Find what's using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F

# Or run on different port
npm run dev -- -p 3001
```

### Problem: Database connection fails
```powershell
# Check if PostgreSQL is running (Docker)
docker ps

# Check if PostgreSQL is running (Local)
# Look for postgres.exe in Task Manager

# Verify DATABASE_URL in .env
# Make sure database 'interview_prep' exists
```

### Problem: Module not found errors
```powershell
# Delete and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### Problem: Prisma errors
```powershell
# Regenerate Prisma client
npm run db:generate

# Reset and recreate database
npx prisma migrate reset
npm run db:push
npm run db:seed
```

### Problem: TypeScript errors
```powershell
# Restart TypeScript server in VS Code
# Press: Ctrl+Shift+P
# Type: "TypeScript: Restart TS Server"
```

---

## 📚 Next Steps After Setup

### 1. Explore the Application
- Browse problems
- Try the code editor
- Submit a solution
- Check your progress
- View submission history

### 2. Read Documentation
- [README.md](README.md) - Overview
- [ARCHITECTURE.md](ARCHITECTURE.md) - System design
- [VISUAL_GUIDE.md](VISUAL_GUIDE.md) - UI walkthrough

### 3. Customize
- Add more problems (edit `prisma/seed.ts`)
- Change colors (edit `tailwind.config.ts`)
- Modify landing page (edit `app/page.tsx`)
- Add OAuth (configure `.env`)

### 4. Deploy
- See [DEPLOYMENT.md](DEPLOYMENT.md)
- Vercel (easiest)
- Docker
- AWS/Railway/Render

---

## 🎯 Quick Test Workflow

```powershell
# 1. Start everything fresh
docker-compose down
docker-compose up -d postgres
npm run db:push
npm run db:seed
npm run dev

# 2. Test in browser
# - Visit http://localhost:3000
# - Sign in with demo@example.com / demo123456
# - Click on a problem
# - Submit code
# - Check dashboard

# 3. View database
npm run db:studio
# Open http://localhost:5555
```

---

## 💡 Pro Tips

### Fast Restart
```powershell
# Kill dev server: Ctrl+C
# Restart
npm run dev
```

### Watch Database Changes
```powershell
# In one terminal
npm run db:studio

# In another terminal
npm run dev

# Now you can see database changes in real-time
```

### Check Everything Works
```powershell
# Run these in sequence
npm run db:generate && npm run db:push && npm run db:seed && npm run dev
```

### Clean Start
```powershell
# Full clean and restart
docker-compose down -v
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
docker-compose up -d postgres
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

---

## 🆘 Getting Help

If you're stuck:

1. **Check error message** - Often tells you exactly what's wrong
2. **Check documentation** - Review setup guides
3. **Check environment** - Verify `.env` file is correct
4. **Check database** - Make sure PostgreSQL is running
5. **Check Node version** - Need Node.js 18+
6. **Google the error** - Someone likely had same issue
7. **Create GitHub issue** - With error details and screenshots

---

## 🎉 Success!

If you can:
- ✅ Visit http://localhost:3000
- ✅ See the landing page
- ✅ Sign in successfully
- ✅ View your dashboard
- ✅ Browse problems
- ✅ Use the code editor

**Congratulations! Your interview prep platform is running!** 🚀

---

## 📞 Quick Reference

**Demo Account:**
- Email: demo@example.com  
- Password: demo123456

**Local URLs:**
- App: http://localhost:3000
- Prisma Studio: http://localhost:5555 (run `npm run db:studio`)
- Database: localhost:5432

**Important Files:**
- Config: `.env`
- Schema: `prisma/schema.prisma`
- Seed: `prisma/seed.ts`

**Most Used Commands:**
```powershell
npm run dev          # Start app
npm run db:studio    # View database
npm run db:seed      # Add sample data
docker-compose up -d # Start database
```

---

Happy coding! 🎊
