# Quick Start Script
# Run this script to quickly set up the project

Write-Host "🚀 Interview Prep Platform - Quick Setup" -ForegroundColor Cyan
Write-Host "=========================================`n" -ForegroundColor Cyan

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js $nodeVersion found" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found. Please install Node.js 18+ from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host "`nInstalling dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Dependencies installed successfully" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

# Check if .env exists
if (!(Test-Path ".env")) {
    Write-Host "`nCreating .env file..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✓ .env file created" -ForegroundColor Green
    Write-Host "⚠ Please edit .env file with your database credentials" -ForegroundColor Yellow
    
    # Generate NEXTAUTH_SECRET
    $secret = node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
    Write-Host "`nGenerated NEXTAUTH_SECRET: $secret" -ForegroundColor Cyan
    Write-Host "Add this to your .env file`n" -ForegroundColor Cyan
} else {
    Write-Host "`n✓ .env file already exists" -ForegroundColor Green
}

# Ask if user wants to set up database
$setupDb = Read-Host "`nDo you want to set up the database now? (y/n)"
if ($setupDb -eq "y" -or $setupDb -eq "Y") {
    Write-Host "`nGenerating Prisma Client..." -ForegroundColor Yellow
    npm run db:generate
    
    Write-Host "`nPushing schema to database..." -ForegroundColor Yellow
    npm run db:push
    
    $seedDb = Read-Host "`nDo you want to seed the database with sample data? (y/n)"
    if ($seedDb -eq "y" -or $seedDb -eq "Y") {
        Write-Host "`nSeeding database..." -ForegroundColor Yellow
        npm run db:seed
        Write-Host "✓ Database seeded successfully" -ForegroundColor Green
        Write-Host "`nDemo Account Created:" -ForegroundColor Cyan
        Write-Host "  Email: demo@example.com" -ForegroundColor White
        Write-Host "  Password: demo123456" -ForegroundColor White
    }
}

Write-Host "`n=========================================`n" -ForegroundColor Cyan
Write-Host "✓ Setup Complete!" -ForegroundColor Green
Write-Host "`nTo start the development server, run:" -ForegroundColor Yellow
Write-Host "  npm run dev`n" -ForegroundColor White
Write-Host "Then open http://localhost:3000 in your browser`n" -ForegroundColor Cyan
