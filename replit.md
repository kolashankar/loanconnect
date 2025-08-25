# Overview

LoanPro is a comprehensive loan broker platform built with Next.js that connects users with loan agents and provides various loan services including personal, business, mortgage, and auto loans. The application features user authentication, contact forms, blog functionality, service information, and pricing plans. It serves as a professional financial services website with modern UI components and robust backend integration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: Next.js 15.5.0 with React 19.1.1 and TypeScript
- **Styling**: Tailwind CSS 4.1.12 with custom CSS variables for theming and design system
- **UI Components**: Custom component library built with Radix UI primitives and class-variance-authority for variant management
- **State Management**: Redux Toolkit with separate slices for authentication and contact form management
- **Routing**: Next.js App Router with file-based routing structure
- **Component Organization**: Feature-based organization with shared components and layout components

## Backend Architecture
- **API Routes**: Next.js API routes for contact form submission and blog post retrieval
- **Database Layer**: Drizzle ORM with PostgreSQL schema definitions for users, contacts, blog posts, and loan applications
- **Data Access**: Repository pattern implemented through DatabaseStorage class with interface abstraction
- **Validation**: Zod schema validation for API request data
- **File Structure**: Clear separation between server logic, shared schemas, and application code

## Authentication & Authorization
- **Provider**: Clerk authentication service for user management
- **Integration**: Full authentication flow with sign-in/sign-up pages and user session management
- **Middleware**: Route protection middleware with public and protected route configuration
- **User Management**: User profile storage in database with Clerk ID association

## Database Design
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Well-defined table structure with proper relationships and constraints
- **Tables**: Users, contacts, blog posts, and loan applications with appropriate foreign key relationships
- **Migration**: Drizzle Kit for database schema management and migrations

## File Upload System
- **Service**: UploadThing integration for secure file uploads
- **Configuration**: Configured file type restrictions and size limits for documents and images
- **Authentication**: Upload middleware ensures only authenticated users can upload files

# External Dependencies

## Core Technologies
- **Next.js**: React framework for production with App Router
- **React & React DOM**: Frontend library for building user interfaces
- **TypeScript**: Static typing for enhanced development experience

## Database & ORM
- **Neon Database**: Serverless PostgreSQL database with WebSocket support
- **Drizzle ORM**: Type-safe ORM with comprehensive schema management
- **Drizzle Kit**: Database migration and schema management tool

## Authentication
- **Clerk**: Complete authentication solution with user management
- **Clerk Next.js**: Framework-specific integration for seamless auth

## UI & Styling
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Radix UI**: Accessible component primitives for React
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Carousel component for image/content sliders

## State Management & Utilities
- **Redux Toolkit**: Modern Redux for predictable state management
- **React Redux**: React bindings for Redux state management
- **Zod**: Schema validation for runtime type checking
- **Class Variance Authority**: Utility for managing component variants
- **clsx & tailwind-merge**: Utility functions for conditional styling

## File Upload & Storage
- **UploadThing**: File upload service with React integration
- **WebSocket (ws)**: Real-time communication support for database connections

## Development Tools
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer
- **Autoprefixer**: CSS vendor prefix automation