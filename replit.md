# Kelly Liao - Professional Portfolio

## Overview

This is a modern, responsive personal portfolio website built for Kelly Liao, showcasing her professional background as an aspiring software engineer and technology management consultant. The application is designed as a single-page website with smooth scrolling navigation between sections including hero, about, skills, projects, and contact information.

The portfolio features a clean, professional design with animated components and is fully customizable through configuration files and component modifications. It serves as a digital resume and showcase for professional work, projects, and contact information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing (single-page application)
- **Styling**: Tailwind CSS for utility-first styling with custom CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible design
- **Animations**: Framer Motion for smooth animations and transitions
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Server**: Express.js with TypeScript for the backend API
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured via Neon serverless)
- **Session Management**: PostgreSQL session store with connect-pg-simple
- **Development**: Hot module replacement and error overlay for development experience

### Design System
- **Theme**: Professional variant with customizable primary colors and light appearance
- **Typography**: Inter font family for clean, readable text
- **Components**: Modular component architecture with consistent styling patterns
- **Responsive Design**: Mobile-first approach with responsive breakpoints

### Content Management
- **Static Content**: All portfolio content is configured through React components
- **Images**: Support for both external URLs and local assets
- **Customization**: Dedicated customization guides and examples for easy personalization
- **Sections**: Modular section components (Hero, About, Skills, Projects, Contact)

### Development Workflow
- **Hot Reloading**: Development server with instant updates
- **Type Checking**: Full TypeScript integration across frontend and backend
- **Error Handling**: Runtime error overlay and comprehensive error boundaries
- **Build Process**: Optimized production builds with static asset generation

## External Dependencies

### Core Frameworks & Libraries
- **React**: Frontend framework with hooks and modern patterns
- **Express.js**: Backend web framework for API and static file serving
- **TypeScript**: Type safety across the entire application
- **Vite**: Build tool and development server

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Unstyled, accessible UI primitives
- **shadcn/ui**: Pre-built component library
- **Framer Motion**: Animation library for smooth transitions
- **Lucide React**: Icon library for consistent iconography

### Database & Backend
- **Drizzle ORM**: Type-safe SQL ORM for database operations
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **Drizzle Kit**: Database migration and schema management tool
- **connect-pg-simple**: PostgreSQL session store for Express

### Development Tools
- **@replit/vite-plugin-shadcn-theme-json**: Theme configuration plugin
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **PostCSS**: CSS processing with Autoprefixer
- **TanStack Query**: Server state management and caching

### External Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Unsplash**: External image hosting for placeholder images
- **Google Fonts**: Web font delivery (Inter font family)

The application is designed to be easily deployable and customizable, with clear separation between content, styling, and functionality. The modular architecture allows for easy maintenance and updates to individual sections without affecting the overall system.