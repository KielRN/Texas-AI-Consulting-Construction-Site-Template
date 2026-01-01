#!/bin/bash

# Railway deployment script
echo "Preparing to deploy to Railway..."

# Install Railway CLI if not already installed
if ! command -v railway &> /dev/null; then
    echo "Installing Railway CLI..."
    npm i -g @railway/cli
fi

# Login to Railway if not already logged in
railway whoami || railway login

# Initialize Railway project if not already initialized
if [ ! -f "railway.json" ]; then
    echo "Initializing Railway project..."
    railway init
fi

# Deploy to Railway
echo "Deploying to Railway..."
railway up

echo "Deployment complete! Your app should be available at the URL provided by Railway."
echo "You can check the status of your deployment with 'railway status'."