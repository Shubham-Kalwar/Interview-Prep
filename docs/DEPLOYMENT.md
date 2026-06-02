# Deployment Guide

This guide covers deploying the Interview Prep Platform to various platforms.

## Prerequisites

- Git repository (GitHub, GitLab, etc.)
- Database (PostgreSQL)
- Environment variables configured

## Option 1: Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Steps:

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure project settings

3. **Add Environment Variables**
   In Vercel dashboard, add these variables:
   ```
   DATABASE_URL=your-production-database-url
   NEXTAUTH_URL=https://your-domain.vercel.app
   NEXTAUTH_SECRET=your-production-secret
   GOOGLE_CLIENT_ID=optional
   GOOGLE_CLIENT_SECRET=optional
   GITHUB_CLIENT_ID=optional
   GITHUB_CLIENT_SECRET=optional
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app is live!

### Database Setup for Vercel

Use a managed PostgreSQL service:

#### Option A: Vercel Postgres
```bash
npm install @vercel/postgres
```
- Enable Vercel Postgres in project settings
- Database URL automatically added

#### Option B: Supabase
- Create project at [supabase.com](https://supabase.com)
- Get connection string
- Add to Vercel environment variables

#### Option C: Railway
- Create project at [railway.app](https://railway.app)
- Add PostgreSQL service
- Copy DATABASE_URL
- Add to Vercel environment variables

## Option 2: Deploy with Docker

### Prerequisites
- Docker and Docker Compose installed
- Domain name (optional)

### Steps:

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up -d
   ```

2. **Access the application**
   - Local: http://localhost:3000
   - Production: Configure reverse proxy (nginx)

3. **Set up reverse proxy (Production)**

   Create `/etc/nginx/sites-available/interview-prep`:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

4. **Enable SSL with Let's Encrypt**
   ```bash
   sudo certbot --nginx -d your-domain.com
   ```

## Option 3: Deploy to AWS

### Using AWS Amplify

1. **Connect repository**
   - Go to AWS Amplify Console
   - Connect your GitHub repository

2. **Configure build settings**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
           - npx prisma generate
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

3. **Add environment variables**
   - Same as Vercel setup

4. **Deploy**
   - Amplify automatically deploys on push

### Using EC2 + PM2

1. **Launch EC2 instance** (Ubuntu 22.04)

2. **Install dependencies**
   ```bash
   sudo apt update
   sudo apt install -y nodejs npm postgresql
   npm install -g pm2
   ```

3. **Clone repository**
   ```bash
   git clone your-repo-url
   cd interview-prep
   npm install
   ```

4. **Set up environment**
   ```bash
   cp .env.example .env
   nano .env  # Edit with production values
   ```

5. **Build and start**
   ```bash
   npm run db:generate
   npm run db:push
   npm run db:seed
   npm run build
   pm2 start npm --name "interview-prep" -- start
   pm2 save
   pm2 startup
   ```

## Option 4: Deploy to Render

1. **Create new Web Service**
   - Go to [render.com](https://render.com)
   - Connect GitHub repository

2. **Configure service**
   - Build Command: `npm install && npx prisma generate && npm run build`
   - Start Command: `npm start`

3. **Add PostgreSQL database**
   - Create PostgreSQL service
   - Copy connection string

4. **Add environment variables**
   - Same as Vercel setup

5. **Deploy**
   - Click "Create Web Service"

## Option 5: Deploy to Railway

1. **Create new project**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Deploy from GitHub repo

2. **Add PostgreSQL**
   - Add PostgreSQL service
   - Link to web service

3. **Configure environment**
   ```
   DATABASE_URL=${{Postgres.DATABASE_URL}}
   NEXTAUTH_URL=${{RAILWAY_PUBLIC_DOMAIN}}
   NEXTAUTH_SECRET=your-secret
   ```

4. **Deploy**
   - Railway auto-deploys on push

## Post-Deployment Checklist

- [ ] Database is accessible
- [ ] Environment variables are set
- [ ] NEXTAUTH_SECRET is secure (use crypto.randomBytes)
- [ ] Database migrations are run
- [ ] Sample data is seeded (optional)
- [ ] SSL certificate is configured
- [ ] Domain DNS is configured
- [ ] OAuth providers are configured (if using)
- [ ] Application loads successfully
- [ ] Authentication works
- [ ] Database operations work

## Environment Variables Reference

Required:
```env
DATABASE_URL=postgresql://user:password@host:5432/dbname
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-very-secret-key
```

Optional (OAuth):
```env
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

## Monitoring & Maintenance

### Set up monitoring
- Use Vercel Analytics
- Set up error tracking (Sentry)
- Monitor database performance

### Backup database
```bash
# PostgreSQL backup
pg_dump -U username dbname > backup.sql

# Restore
psql -U username dbname < backup.sql
```

### Update application
```bash
git pull origin main
npm install
npx prisma generate
npm run build
pm2 restart interview-prep  # if using PM2
```

## Troubleshooting

### Build fails
- Check Node.js version (18+)
- Verify DATABASE_URL format
- Ensure Prisma schema is valid

### Database connection fails
- Check firewall rules
- Verify connection string
- Ensure database is running

### OAuth not working
- Verify callback URLs
- Check client ID/secret
- Ensure NEXTAUTH_URL is correct

## Security Best Practices

1. Use strong NEXTAUTH_SECRET
2. Enable SSL/HTTPS
3. Use environment variables for secrets
4. Keep dependencies updated
5. Enable CORS properly
6. Implement rate limiting
7. Use database connection pooling
8. Regular security audits

## Performance Optimization

1. Enable Next.js image optimization
2. Use CDN for static assets
3. Implement database indexing
4. Enable caching
5. Use connection pooling
6. Optimize bundle size
7. Enable compression

## Support

For deployment issues:
- Check application logs
- Review Prisma logs
- Check database logs
- Contact support if needed

Happy deploying! 🚀
