# GT SYSTEM PDV Landing Page

## Overview

This project is a modern, responsive landing page for GT SYSTEM PDV - a point-of-sale system designed for MEIs, micro and small businesses in retail, bars and restaurants. The landing page is built as a persuasive marketing site to attract customers to try and purchase the PDV system, highlighting its key benefits like offline functionality, NFC-e integration, and multi-platform support.

The application uses a React-based frontend with a Node.js/Express backend, configured for both development and production deployment. The landing page features a clean, modern design with a green color scheme (#32CD32) and includes multiple sections showcasing system benefits, features, testimonials, and call-to-action elements.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Components**: Extensive use of Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom design system variables and utility classes
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Development**: tsx for TypeScript execution in development
- **Production**: esbuild for fast, optimized bundling
- **Middleware**: Express middleware for JSON parsing, URL encoding, and request logging

### Database Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured via DATABASE_URL environment variable)
- **Provider**: Neon Database serverless PostgreSQL
- **Migrations**: Drizzle Kit for schema migrations and database management
- **Schema**: Shared schema definitions between frontend and backend

### Development Environment
- **Monorepo Structure**: Client, server, and shared code in separate directories
- **Path Aliases**: TypeScript path mapping for cleaner imports (@/, @shared/, @assets/)
- **Hot Reload**: Vite HMR for frontend, tsx for backend development server
- **Error Handling**: Replit runtime error overlay for better debugging experience

### Design System
- **Component Library**: shadcn/ui with New York style variant
- **Design Tokens**: CSS custom properties for consistent theming
- **Color Scheme**: Green-focused theme with neutral base colors
- **Typography**: Inter font family for modern, readable text
- **Icons**: Lucide React icons with Font Awesome integration
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight routing library for React
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Integration layer for form validation schemas

### Database and Backend
- **@neondatabase/serverless**: PostgreSQL database provider
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-zod**: Zod integration for schema validation
- **connect-pg-simple**: PostgreSQL session store for Express

### UI and Design
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx**: Conditional className utility
- **lucide-react**: Modern icon library

### Development Tools
- **vite**: Fast build tool and development server
- **tsx**: TypeScript execution for Node.js
- **esbuild**: Fast JavaScript bundler for production
- **drizzle-kit**: Database migration and introspection tool

### Replit Integration
- **@replit/vite-plugin-runtime-error-modal**: Enhanced error display in development
- **@replit/vite-plugin-cartographer**: Development tooling integration

The architecture prioritizes modern development practices, type safety, and performance while maintaining a clean separation of concerns between the presentation layer, business logic, and data persistence.