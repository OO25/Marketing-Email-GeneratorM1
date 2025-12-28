# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Common Commands

### Development
```bash
npm run dev          # Start dev server at http://localhost:5173
npm run build        # Build for production (outputs to dist/)
npm run preview      # Preview production build
npm run lint         # Run ESLint on all source files
```

### Installation
```bash
npm install          # Install all dependencies
```

## Architecture Overview

This is a single-page React application that generates HTML marketing emails from templates. The application uses a **unidirectional data flow** pattern where all state is managed in the root `App.jsx` component and flows down to child components via props.

### Core Data Flow
1. User selects a template → stored in `selectedTemplate` state
2. User uploads images → stored in `images` state (array of objects with `file`, `url`, `name`)
3. User fills form fields → stored in `formData` state object
4. `useEffect` in `App.jsx` watches these states and triggers `generateEmail()` utility
5. Generated HTML email is stored in `generatedEmail` state
6. HTML is rendered in `EmailPreview` component which provides copy/download functionality

### Key Architecture Patterns

**State Management**: Single source of truth in `App.jsx` - no external state management library. Form data is managed as a single object with fields: `title`, `description`, `ctaText`, `companyName`, `discount`.

**Image Handling**: Images are stored as data URLs using `URL.createObjectURL()` for immediate preview. The generated email HTML embeds these data URLs directly (suitable for preview but note: real email systems may require hosted image URLs).

**Template System**: Templates are defined in `src/templates/emailTemplates.js` as an array of objects. Each template has:
- `id`: unique identifier
- `name` and `description`: metadata
- `template`: function that receives data object and returns HTML string with inline CSS

**Component Structure**:
- `App.jsx`: Root component managing all state and layout
- `TemplateSelector.jsx`: Radio button group for template selection
- `ImageUpload.jsx`: Drag-and-drop file input with preview grid and remove functionality
- `TextInput.jsx`: Reusable form input (supports both single-line and multiline)
- `EmailPreview.jsx`: Renders HTML preview and provides export options (copy/download)

### HTML Email Generation
The `emailGenerator.js` utility is minimal - it simply validates that a template exists and passes data to the template function. All HTML generation logic is in the template definitions themselves. Templates use inline CSS (required for email compatibility) and are structured with tables/divs depending on the layout needs.

## Tech Stack Details

- **React 19**: Uses modern hooks (useState, useEffect)
- **Vite**: Dev server and build tool (default config)
- **Tailwind CSS**: Utility-first styling for the React UI (not used in generated emails)
- **ESLint**: Configured with React Hooks rules and React Refresh plugin

## Development Notes

### Adding New Templates
To add a new email template:
1. Add template object to `src/templates/emailTemplates.js` array
2. Template function receives data object with: `title`, `description`, `ctaText`, `companyName`, `discount`, `images`
3. Use inline CSS styles (required for email client compatibility)
4. Handle missing/empty data gracefully with fallback values or conditional rendering

### Working with Images
Images are converted to blob URLs on upload. For production use, consider:
- These URLs are temporary and only work in the current browser session
- Real email systems require hosted image URLs
- Consider adding image upload to CDN/storage service and replacing blob URLs with permanent URLs

### Component Patterns
Components follow a consistent pattern:
- Functional components with hooks
- Props destructured in function parameters
- Event handlers prefixed with `handle` (e.g., `handleFileChange`)
- Callback props prefixed with `on` (e.g., `onImagesChange`)
- Tailwind classes used for all styling

### ESLint Configuration
Custom rule: unused variables starting with uppercase are ignored (useful for React components that may be defined but not yet used). The linter uses the flat config format (ESLint 9+).
