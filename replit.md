# Professional Portfolio Website

## Overview

This is a full-stack professional portfolio website built with React, Express, and TypeScript. The application features a modern, responsive design showcasing professional experience, skills, and contact information. It's designed as a single-page application with smooth scrolling navigation and animated sections. The backend is set up with Express.js and includes database integration with Drizzle ORM and PostgreSQL, though the current implementation focuses primarily on the frontend portfolio display.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds
- **Animations**: AOS (Animate On Scroll) library for smooth scroll-triggered animations

### Backend Architecture
- **Server Framework**: Express.js with TypeScript for type-safe server development
- **Database ORM**: Drizzle ORM for type-safe database operations with PostgreSQL
- **Session Management**: Uses connect-pg-simple for PostgreSQL-based session storage
- **Development Setup**: Hot reload with Vite middleware integration for seamless full-stack development

### Component Structure
- **Layout Components**: Navigation, Hero, About, Skills, Services, Contact, and Resume sections
- **UI Components**: Comprehensive shadcn/ui component library including buttons, cards, forms, dialogs, and more
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints
- **Accessibility**: Built-in accessibility features through Radix UI primitives

### Database Schema
- **User Management**: Basic user schema with username/password authentication structure
- **PostgreSQL Integration**: Configured with Drizzle for schema management and migrations
- **Environment Configuration**: Database URL configuration for different environments

### Development Workflow
- **Type Safety**: Full TypeScript coverage across frontend, backend, and shared schemas
- **Code Quality**: ESLint and Prettier integration for consistent code formatting
- **Build Process**: Separate build configurations for client and server with optimized bundling
- **Development Server**: Integrated Vite dev server with Express backend for seamless development

## External Dependencies

### Core Frontend Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form with validation
- **UI Framework**: Tailwind CSS with PostCSS for styling
- **Component Library**: Comprehensive Radix UI primitives for accessible components
- **Icons**: Font Awesome and Lucide React for iconography
- **Animations**: AOS library for scroll animations and Embla Carousel for interactive elements

### Backend Dependencies
- **Database**: Neon serverless PostgreSQL with Drizzle ORM
- **Session Storage**: connect-pg-simple for PostgreSQL session management
- **Validation**: Zod for runtime type validation with Drizzle integration
- **Utilities**: date-fns for date manipulation and various utility libraries

### Development Tools
- **Build Tools**: Vite with React plugin and TypeScript support
- **Development Environment**: tsx for TypeScript execution and esbuild for production builds
- **Database Tools**: Drizzle Kit for schema management and migrations
- **Replit Integration**: Special plugins for Replit development environment

### External Services
- **Google Fonts**: Poppins font family for typography
- **Unsplash**: Professional stock images for profile photos and backgrounds
- **Google Analytics**: Configured for website analytics tracking
- **External Links**: LinkedIn, GitHub, and calendar scheduling integration points