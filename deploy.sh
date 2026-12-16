#!/bin/bash

# Quick Deployment Script for Apex Public Central School Website
# This will deploy your website to Vercel

echo "🚀 Deploying Apex Public Central School Website to Vercel..."
echo ""

# Check if logged in
if ! vercel whoami > /dev/null 2>&1; then
    echo "⚠️  Not logged in to Vercel. Opening browser for login..."
    vercel login
fi

# Deploy to production
echo ""
echo "📦 Building and deploying to production..."
vercel --prod

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📝 Next steps:"
echo "1. The URL will be shown above"
echo "2. Add custom domain 'apexalg.in' in Vercel dashboard"
echo "3. Configure Google Sheets (see DEPLOYMENT.md)"
echo ""
