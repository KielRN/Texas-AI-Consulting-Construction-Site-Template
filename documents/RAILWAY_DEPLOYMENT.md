# Railway Deployment Documentation

## Issue Identified

The deployment on Railway was failing during the build process with the following error:

```
npm error Could not resolve dependency:
npm error   peer react@"^16.8 || ^17.0 || ^18.0" from vaul@0.9.9
npm error     vaul@"^0.9.6" from the root project
npm error Conflicting peer dependency: react@18.3.1
```

This error occurred because:

1. The project was using React 19 (`"react": "^19"`)
2. The `vaul` package (drawer/modal component) only supports React versions up to 18 (`"^16.8 || ^17.0 || ^18.0"`)
3. This dependency conflict caused the `npm ci` command to fail during the Docker build stage

## Solution

The solution was to downgrade React from version 19 to version 18 to make it compatible with the `vaul` package:

1. Updated `package.json` to use React 18:
   ```json
   "react": "^18",
   "react-dom": "^18",
   ```

2. Updated TypeScript types to match:
   ```json
   "@types/react": "^18",
   "@types/react-dom": "^18",
   ```

## Updated Solution

After downgrading React to version 18, we encountered additional issues with package-lock.json being out of sync with the updated package.json. This resulted in the following error:

```
npm error `npm ci` can only install packages when your package.json and package-lock.json or npm-shrinkwrap.json are in sync. Please update your lock file with `npm install` before continuing.
```

To fix this, we modified the Dockerfile to use `npm install` instead of `npm ci`:

```diff
- # Install dependencies
- RUN npm ci
+ # Install dependencies
+ # Using npm install instead of npm ci to resolve package-lock.json mismatches
+ RUN npm install --legacy-peer-deps
```

This change:
1. Uses `npm install` which can update the package-lock.json file to match package.json
2. Uses the `--legacy-peer-deps` flag to handle any remaining peer dependency conflicts

## Issue 3: Healthcheck Failure

After resolving the build issues, the deployment continued to fail during the healthcheck phase with:

```
sh: next: not found
```

The problem was a mismatch between how we build the application and how we were trying to start it:

1. Our Dockerfile correctly builds a Next.js standalone application with `output: 'standalone'` in next.config.mjs
2. The Dockerfile's CMD is set to `["node", "server.js"]` to run this standalone build
3. However, our railway.toml was using `startCommand = "npm start"` which runs `next start` (from package.json)
4. The `next` command wasn't available in the deployed container's PATH

### Solution for Healthcheck Failure

We updated railway.toml to use the correct start command:

```diff
[deploy]
- startCommand = "npm start"
+ startCommand = "node server.js"
```

This ensures that Railway uses the same command as defined in the Dockerfile to start the application.

## Potential Alternative Solutions

If you need to use React 19 in the future, consider these options:

1. Replace `vaul` with a different drawer/modal component that supports React 19
2. Fork and update the `vaul` package to be compatible with React 19
3. Use the `--legacy-peer-deps` flag during installation (not recommended for production)
4. Update package-lock.json locally by running `npm install` after making changes to package.json, then commit the updated lock file

## Deployment Configuration

This project uses:
- Docker for containerization with custom npm install options
- Next.js output: 'standalone' for optimized Railway deployment
- Railway.toml for configuration