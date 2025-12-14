#!/bin/bash

# Waitlist Setup Helper Script
# This script helps you set up your Supabase waitlist quickly

echo "🚀 STND Waitlist Setup Helper"
echo "================================"
echo ""

# Check if .env exists
if [ -f .env ]; then
    echo "✅ .env file already exists"
else
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo "✅ .env file created"
    echo ""
    echo "⚠️  IMPORTANT: Edit .env and add your Supabase credentials:"
    echo "   - VITE_SUPABASE_URL"
    echo "   - VITE_SUPABASE_ANON_KEY"
    echo ""
    echo "   Get these from: https://app.supabase.com/project/_/settings/api"
    echo ""
fi

# Check if node_modules exists
if [ -d node_modules ]; then
    echo "✅ Dependencies already installed"
else
    echo "📦 Installing dependencies..."
    npm install
fi

echo ""
echo "================================"
echo "📋 Next Steps:"
echo "================================"
echo ""
echo "1. 🌐 Create Supabase Project"
echo "   → Go to: https://supabase.com"
echo "   → Create new project (takes ~2 min)"
echo ""
echo "2. 🔑 Get Your Credentials"
echo "   → Dashboard → Settings → API"
echo "   → Copy: Project URL & anon/public key"
echo ""
echo "3. ⚙️  Update .env File"
echo "   → Edit .env with your credentials"
echo ""
echo "4. 🗄️  Run Database Schema"
echo "   → Supabase Dashboard → SQL Editor"
echo "   → Copy/paste from: supabase-schema.sql"
echo "   → Click 'Run'"
echo ""
echo "5. 🧪 Test Your Waitlist"
echo "   → Run: npm run dev"
echo "   → Click 'Join Waitlist'"
echo "   → Check Supabase Table Editor"
echo ""
echo "================================"
echo "📚 Documentation:"
echo "================================"
echo "• Quick Start    → SUPABASE_QUICK_START.md"
echo "• Detailed Setup → SUPABASE_SETUP.md"
echo "• Testing Guide  → TESTING_GUIDE.md"
echo "• Implementation → WAITLIST_IMPLEMENTATION.md"
echo ""
echo "Good luck! 🎉"
