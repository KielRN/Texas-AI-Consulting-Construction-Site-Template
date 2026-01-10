# Product Requirements Document (PRD) - Construction Site Template

> **Note**: This document serves as the Product Requirements specification for the "Construction Site Template" project.

## 1. Introduction

### 1.1 Purpose
The purpose of the **Construction Site Template** is to provide a high-performance, aesthetically pleasing, and conversion-optimized website foundation specifically designed for construction and trade businesses. It leverages modern AI tools and integrations to streamline customer inquiries and enhance business efficiency.

### 1.2 Scope
This PRD covers the frontend user experience, the contact form integration with external automation tools (n8n), and the deployment readiness of the application. It outlines the core features available to the end-user (the construction business client) and their customers.

### 1.3 Definitions
-   **User**: A visitor to the construction website (potential customer).
-   **Admin/Client**: The owner of the construction business using this template.
-   **Lead**: A prospective customer who submits the contact form.
-   **n8n**: The workflow automation tool used to handle form submissions.

## 2. Product Overview

### 2.1 Product Vision
To be the definitive "Construction Site Template" that combines rugged, professional aesthetics with cutting-edge lead capture technology, allowing construction businesses to deploy a sophisticated web presence with minimal effort.

### 2.2 Target Audience
-   **Primary**: Residential and Commercial Construction Companies.
-   **Secondary**: Trade contractors (Plumbing, Electrical, HVAC) requiring a professional portfolio and contact point.

### 2.3 Key Value Proposition
-   **Speed**: Faster load times using Next.js 15.
-   **Professionalism**: Clean, accessible UI components.
-   **Automation First**: Built-in simple integration for AI/Automation workflows via webhooks.

## 3. Functional Requirements

### 3.1 Public Website Pages
The application must provide the following core pages/views:
-   **Home Page**:
    -   Hero section with clear Value Proposition.
    -   Services overview.
    -   "About" or "Why Us" section.
    -   Testimonials/Social Proof.
-   **Navigation**:
    -   Responsive Navbar with links to key sections.
    -   Mobile-responsive menu (hamburger/sheet).
-   **Footer**:
    -   Copyright information.
    -   Social media links.
    -   Quick links.

### 3.2 Lead Capture (Contact Form)
The core feature for business generation.
-   **Fields**: Name, Email, Phone (Optional), Subject (Optional), Message.
-   **Validation**: Real-time validation (Zod) ensuring data quality.
-   **User Feedback**: Instant visual feedback on successful submission or error.
-   **Bot Protection**: Invisible "honeypot" fields and timestamp checks to prevent spam without CAPTCHA friction.
-   **Reliability**: Client-side retry mechanism for failed network requests.

### 3.3 Theming & Personalization
-   **Dark/Light Mode**: Support for system preference and manual toggle (using `next-themes`).
-   **Construction Aesthetic**: Use of professional typography (Inter) and structure suitable for showing project portfolios.

### 3.4 SEO & Analytics
-   **Metadata**: Configurable title and descriptions for SEO ranking.
-   **Performance**: High Core Web Vitals scores via Next.js optimizations.

## 4. User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| 1  | Visitor | View the site on my mobile phone | I can research the company while on a job site or on the go. |
| 2  | Visitor | Fill out a contact form easily | I can request a quote without calling. |
| 3  | Visitor | Know if my message was sent | I am confident the company received my inquiry. |
| 4  | Business Owner | Receive leads in my n8n workflow | I can automate follow-ups and CRM entry. |
| 5  | Business Owner | Deploy the site easily | I don't have to hire a developer for maintenance. |

## 5. Non-Functional Requirements

### 5.1 Performance
-   Lighthouse Performance score > 90.
-   First Contentful Paint (FCP) < 1.5s.

### 5.2 Accessibility
-   Semantic HTML structure.
-   ARIA labels on interactive elements (Forms, Buttons).
-   Keyboard navigability for all menus and forms.

### 5.3 Compatibility
-   Supported Browsers: Chrome (last 2 versions), Firefox, Safari, Edge.
-   Responsive Breakpoints: Mobile (<640px), Tablet (768px), Desktop (1024px+).

### 5.4 Reliability
-   The contact form must handle network interruptions gracefully using local storage queues.
