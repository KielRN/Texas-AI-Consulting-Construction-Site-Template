# Technical Requirements Document (TRD) - Construction Site Template

> **Note**: This document provides the technical specifications and implementation details for the "Construction Site Template".

## 1. System Architecture

### 1.1 Overview
The system is built as a **monolithic frontend application** using Next.js, which handles both the UI rendering (Server-Side Rendering & Static Site Generation) and API proxying.

-   **Frontend**: Next.js 15 (React 18).
-   **Styling**: Tailwind CSS, Shadcn/UI (Radix Primitives).
-   **Language**: TypeScript.
-   **Infrastructure**: Railway (Dockerized).

### 1.2 High-Level Diagram
```mermaid
graph LR
    User[User Browser] -->|HTTPS| NextJS[Next.js App / Railway]
    NextJS -->|Internal API| Proxy[API Route: /api/contact]
    Proxy -->|HTTPS POST| N8N[n8n Webhook]
    User -.->|Fallback Retry| N8N
```

## 2. Frontend Specifications

### 2.1 Core Technologies
-   **Framework**: Next.js 15.2.4 (App Router).
-   **Library**: React 18 (pinned due to `vaul` dependency compatibility).
-   **Validation**: `zod` for schema validation.
-   **Forms**: `react-hook-form` for state management.
-   **Data Fetching**: Native `fetch` API.

### 2.2 Component Architecture
-   **UI Library**: `components/ui/` contains reusable atomic components (buttons, inputs) based on shadcn/ui.
-   **Theme**: Managed by `next-themes` (`ThemeProvider` in `layout.tsx`).
-   **Icons**: `lucide-react`.

### 2.3 State Management
-   **Local State**: `useState` for UI interactions (modals, mobile menu).
-   **Form State**: `react-hook-form` manages form inputs and validation states.
-   **Persistence**: `localStorage` is used for persisting failed form submissions for the retry mechanism.

## 3. Backend & API Specifications

### 3.1 API Proxy Pattern
To secure the webhook URL and strictly control the data shape sent to the automation platform, the application uses an internal API Key/Proxy pattern.

-   **Endpoint**: `POST /api/contact`
-   **Input**: JSON payload (Contact Form Values + Metadata).
-   **Output**: Forwarded JSON response from n8n or error status.
-   **Security**: Validates `NEXT_PUBLIC_CONTACT_WEBHOOK` environment variable exists before forwarding.

### 3.2 Webhook Integration
-   **Target**: n8n Workflow.
-   **Protocol**: HTTP POST.
-   **Payload Structure**:
    ```json
    {
      "name": "String",
      "email": "String",
      "phone": "String",
      "subject": "String",
      "message": "String",
      "submittedAt": "ISO Date String"
    }
    ```

## 4. Deployment & Infrastructure

### 4.1 Railway Deployment
The application is deployed on Railway.com using a custom Docker configuration.

-   **Build Command**: `next build` (Output: Standalone).
-   **Start Command**: `node server.js` (Defined in `railway.toml`).
-   **Port**: 3000 (Exposed via Docker).

### 4.2 Docker Configuration
The `Dockerfile` is optimized for production:
-   **Base Image**: `node:18-alpine` (implied or similar for React 18 compatibility).
-   **Dependencies**: Installed using `npm install --legacy-peer-deps` to resolve React 19/18 peer dependency conflicts.
-   **Output**: Copies `.next/standalone` to reduce image size.

### 4.3 Environment Variables
The following environment variables are required for production:

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_CONTACT_WEBHOOK` | Full URL of the n8n webhook workflow. | Yes |
| `NODE_ENV` | Set to `production` by Railway. | Yes |

## 5. Security & Compliance

### 5.1 Bot Mitigation
-   **Client-Side**: Honeypot field (hidden input) and submission timestamp analysis.
-   **Server-Side**: API route acts as a gatekeeper, can be extended for IP rate limiting if needed.

### 5.2 Content Security
-   **CORS**: The client talks to its own origin (`/api/contact`), avoiding cross-origin issues for the primary submission flow.
-   **Headers**: Standard Next.js security headers are recommended.

## 6. Known Issues & Workarounds

### 6.1 React 18 Dependency
-   **Issue**: `vaul` package requires React < 19.
-   **Resolution**: Explicitly installed `react@18` and `react-dom@18`. `npm install` flags used to bypass peer dep checks.

### 6.2 Service Worker 404
-   **Issue**: Legacy service worker registration caused 404 errors.
-   **Resolution**: Script added to `layout.tsx` to unregister existing service workers on client load.

### 6.3 Healthcheck Mismatch
-   **Issue**: Railway `npm start` vs Docker `node server.js`.
-   **Resolution**: `railway.toml` updated to explicitly use `node server.js`.
