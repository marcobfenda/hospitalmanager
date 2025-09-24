#!/bin/bash

echo "🚀 Pushing Hospital Management System to GitHub..."
echo ""
echo "This script will push your code to: https://github.com/marcobfenda/hospitalmanager"
echo ""
echo "You'll need your GitHub Personal Access Token."
echo "If you don't have one, create it at: https://github.com/settings/tokens"
echo ""

# Check if we're in the right directory
if [ ! -f "README.md" ]; then
    echo "❌ Error: Please run this script from the hospital project root directory"
    exit 1
fi

# Check if git remote is set
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "❌ Error: Git remote origin not set"
    exit 1
fi

echo "📋 Repository Status:"
echo "   Remote URL: $(git remote get-url origin)"
echo "   Branch: $(git branch --show-current)"
echo "   Files to push: $(git log --oneline | wc -l) commits"
echo ""

echo "🔄 Attempting to push..."
echo ""

# Try to push
if git push -u origin main; then
    echo ""
    echo "✅ SUCCESS! Your Hospital Management System has been pushed to GitHub!"
    echo ""
    echo "🌐 Repository URL: https://github.com/marcobfenda/hospitalmanager"
    echo ""
    echo "📊 What was pushed:"
    echo "   • Laravel backend with API endpoints"
    echo "   • Vue.js frontend with modern UI"
    echo "   • User authentication and role management"
    echo "   • Patient, Doctor, Appointment management"
    echo "   • User profile management"
    echo "   • Docker configuration"
    echo "   • Test suite"
    echo ""
    echo "🎉 Your project is now live on GitHub!"
else
    echo ""
    echo "❌ Push failed. This usually means:"
    echo "   1. Authentication issue - you need a Personal Access Token"
    echo "   2. Network connectivity issue"
    echo ""
    echo "🔧 To fix authentication:"
    echo "   1. Go to: https://github.com/settings/tokens"
    echo "   2. Generate new token (classic) with 'repo' scope"
    echo "   3. Run: git push -u origin main"
    echo "   4. Use your token as the password when prompted"
    echo ""
    echo "📞 Or try: git remote set-url origin git@github.com:marcobfenda/hospitalmanager.git"
    echo "   (if you have SSH keys set up)"
fi
