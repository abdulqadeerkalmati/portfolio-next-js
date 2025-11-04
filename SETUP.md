# Portfolio Setup Guide

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create environment file**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local`:
   ```
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here
   ```

3. **Seed the database**
   ```bash
   npm run seed
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Access the site**
   - Portfolio: http://localhost:3000
   - Admin: http://localhost:3000/admin/login

## Default Admin Credentials

- **Email**: admin@portfolio.com
- **Password**: admin123

⚠️ **Change these after first login!**

## Gmail SMTP Configuration

1. Enable 2-Step Verification in Google Account
2. Generate App Password (Security → App passwords)
3. In Admin Panel → Settings:
   - SMTP Host: `smtp.gmail.com`
   - SMTP Port: `587`
   - SMTP User: your-email@gmail.com
   - SMTP Password: your-app-password

## Features

- Hero, About, Skills, Projects, Contact sections
- Fixed header with smooth scroll
- Admin panel for content management
- Contact form with email notifications
- SQLite database
- Responsive design
- Color theme from codebridge.tech

