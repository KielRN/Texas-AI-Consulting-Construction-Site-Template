# Texas Construction Template

A modern, responsive website for Texas Construction Template built with Next.js and Tailwind CSS.

## Development

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Local Development

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Deployment to Railway

This project is configured for easy deployment to [Railway.com](https://railway.com).

### Deployment Steps

1. Create an account on [Railway.com](https://railway.com)
2. Create a new project
3. Connect your GitHub repository
4. Railway will automatically detect the Dockerfile and build/deploy your application

Alternatively, you can use the included deployment script:

```bash
# Make the script executable
chmod +x railway-deploy.sh

# Run the deployment script
./railway-deploy.sh
```

This script will install the Railway CLI if needed, help you log in, and deploy your application.

### Environment Variables

The application is already configured with production environment variables in `.env.production`. If you need to add additional environment variables:

1. Go to your project settings in Railway
2. Navigate to the "Variables" tab
3. Add your environment variables

### Deployment Features

- Dockerfile-based deployment
- Automatic HTTPS
- Built-in CI/CD pipeline
- Environment variable management

## Project Structure

- `app/` - Application pages and routes
- `components/` - Reusable UI components
- `public/` - Static assets
- `styles/` - Global styles

## Technology Stack

- **Framework**: Next.js
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **Deployment**: Railway.com