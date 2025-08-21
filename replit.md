# Overview

This is a full-stack portfolio website application built with React and Express, showcasing a personal portfolio for Prashanth Chittimalla, a Computer Science Engineering student specializing in Data Science. The application features a modern, responsive design with smooth animations and interactive components, displaying sections for about, education, skills, projects, and contact information.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Comprehensive component system using Radix UI primitives with shadcn/ui styling
- **Styling**: Tailwind CSS with custom CSS variables for theming and dark mode support
- **Routing**: Client-side routing implemented with Wouter for lightweight navigation
- **State Management**: TanStack React Query for server state management and data fetching
- **Animations**: Framer Motion for smooth page transitions and interactive animations
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: Hot reloading with Vite integration for development mode
- **Storage**: In-memory storage implementation with interface for future database integration
- **Build**: esbuild for production bundling

## Data Storage Solutions
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe schema definitions
- **Database**: PostgreSQL with Neon serverless database integration
- **Schema**: User table with username/password fields and UUID primary keys
- **Migrations**: Drizzle Kit for database schema management

## Authentication and Authorization
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **Storage Interface**: Abstracted storage layer supporting user CRUD operations
- **Future Implementation**: Authentication system ready for implementation with existing user schema

## Development and Build Configuration
- **Monorepo Structure**: Shared schema and utilities between client and server
- **TypeScript**: Strict configuration with path mapping for clean imports
- **Linting**: Path aliases configured for components, utilities, and shared modules
- **Hot Reload**: Vite dev server with Express middleware integration

# External Dependencies

## UI and Styling
- **Radix UI**: Complete set of accessible UI primitives (accordion, alert-dialog, avatar, button, etc.)
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Lucide React**: Icon library for consistent iconography
- **Framer Motion**: Animation library for smooth transitions and interactions

## Data and State Management
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form state management with validation
- **Zod**: TypeScript-first schema validation
- **Drizzle ORM**: Type-safe database toolkit

## Database and Infrastructure
- **Neon Database**: Serverless PostgreSQL database service
- **Connect-pg-simple**: PostgreSQL session store for Express sessions

## Development Tools
- **Vite**: Fast build tool and development server
- **esbuild**: JavaScript bundler for production builds
- **TSX**: TypeScript execution for development
- **Replit Plugins**: Cartographer and runtime error modal for Replit integration

## Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional className utility
- **class-variance-authority**: Component variant management
- **nanoid**: Unique ID generation