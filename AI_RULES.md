# AI Rules for Lovable Project

This document outlines the technical stack and specific library usage guidelines for this project to ensure consistency, maintainability, and adherence to best practices.

## Tech Stack Overview

*   **Framework**: React (with Vite for fast development)
*   **Language**: TypeScript for type safety and improved developer experience.
*   **Styling**: Tailwind CSS for utility-first styling, ensuring responsive and consistent UI.
*   **UI Components**: shadcn/ui for pre-built, accessible, and customizable UI components, built on Radix UI.
*   **Routing**: React Router DOM for declarative client-side routing.
*   **Data Fetching & State Management**: TanStack React Query for efficient server state management.
*   **Form Management**: React Hook Form for robust form handling and validation.
*   **Schema Validation**: Zod for defining and validating data schemas, often used with React Hook Form.
*   **Icons**: Lucide React for a comprehensive set of customizable SVG icons.
*   **Toast Notifications**: Sonner for elegant and accessible toast notifications.

## Library Usage Rules

To maintain a consistent and efficient codebase, please adhere to the following rules when using libraries:

*   **UI Components**:
    *   Always prioritize `shadcn/ui` components for building the user interface.
    *   If a required component is not available in `shadcn/ui` or needs significant custom logic, create a new component in `src/components/` and style it using Tailwind CSS.
    *   **DO NOT** modify files within `src/components/ui/` as these are managed by `shadcn/ui`.
*   **Styling**:
    *   All styling **MUST** be done using Tailwind CSS utility classes.
    *   Avoid inline styles or creating new `.css` files for component-specific styling. Global styles are managed in `src/index.css`.
*   **Routing**:
    *   Use `react-router-dom` for all navigation and route definitions.
    *   Keep the main application routes centralized in `src/App.tsx`.
*   **Form Handling**:
    *   For any forms, use `react-hook-form` to manage form state, validation, and submission.
    *   Integrate `zod` for defining validation schemas for form inputs.
*   **Data Fetching**:
    *   Utilize `@tanstack/react-query` for fetching, caching, synchronizing, and updating server state.
*   **Icons**:
    *   All icons should be imported and used from the `lucide-react` library.
*   **Notifications**:
    *   Use `sonner` for displaying toast notifications to the user.
*   **Utility Functions**:
    *   General utility functions (e.g., `cn` for Tailwind class merging) should reside in `src/lib/utils.ts`.
*   **Custom Hooks**:
    *   Any custom React hooks should be created in `src/hooks/`.
*   **File Structure**:
    *   Pages should be placed in `src/pages/`.
    *   Reusable components should be placed in `src/components/`.
    *   `shadcn/ui` components are in `src/components/ui/`.