# Authentication Setup Guide

This guide will help you set up Supabase authentication for your Poll Pop application.

## Prerequisites

1. A Supabase account (sign up at [supabase.com](https://supabase.com))
2. Node.js and npm installed

## Setup Steps

### 1. Create a Supabase Project

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Click "New Project"
3. Choose your organization and fill in project details
4. Wait for the project to be created

### 2. Get Your Supabase Credentials

1. In your Supabase project dashboard, go to Settings > API
2. Copy the following values:
   - `Project URL` (for NEXT_PUBLIC_SUPABASE_URL)
   - `anon public` key (for NEXT_PUBLIC_SUPABASE_ANON_KEY)

### 3. Configure Environment Variables

1. Copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

2. Fill in your Supabase credentials in `.env.local`:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   ```

### 4. Configure Authentication Providers

#### Email Authentication (Default)

Email authentication is enabled by default in Supabase.

#### Google OAuth (Optional)

To enable Google sign-in:

1. Go to Authentication > Providers in your Supabase dashboard
2. Enable Google provider
3. Add your Google OAuth credentials:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create or select a project
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized redirect URIs:
     - `https://your-project.supabase.co/auth/v1/callback`
     - `http://localhost:3000/auth/callback` (for development)

### 5. Set Up Database (Optional)

If you want to store additional user data or voting records:

1. Go to Database > Tables in Supabase dashboard
2. Create necessary tables for your polls and votes
3. Set up Row Level Security (RLS) policies

### 6. Test the Setup

1. Start your development server:

   ```bash
   npm run dev
   ```

2. Navigate to `http://localhost:3000`
3. Click "Sign In" and test both email and Google authentication
4. Try voting on a poll to ensure authentication is working

## Features Included

- ✅ Email/Password authentication
- ✅ Google OAuth integration
- ✅ Protected voting functionality
- ✅ User session management
- ✅ Automatic redirects for unauthenticated users
- ✅ Sign out functionality

## Security Notes

- Users can view polls without authentication
- Voting requires authentication
- Session tokens are automatically refreshed
- Secure cookie handling for authentication state

## Troubleshooting

### Common Issues

1. **"Invalid API key" error**: Check your environment variables
2. **OAuth redirect issues**: Verify your redirect URIs in provider settings
3. **Session not persisting**: Ensure middleware is properly configured

### Environment Variables Not Working

Make sure your `.env.local` file is in the root directory and restart your development server after adding environment variables.
