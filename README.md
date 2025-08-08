# React TypeScript Template

A modern React project template with TypeScript, Vite, SCSS, and comprehensive code quality tools.

## 🚀 Features

- **React 18** with TypeScript
- **Vite** for fast development and building
- **SCSS** with enforced color palette system
- **Yarn** package management
- **Strict TypeScript** configuration with comprehensive type checking
- **ESLint** with TypeScript rules
- **Prettier** for consistent code formatting
- **Stylelint** for SCSS linting and style enforcement
- **Strongly typed components** with proper interfaces
- **Custom hooks** with type safety
- **Environment variables** with TypeScript support
- **Utility functions** with type guards
- **VS Code tasks** for development workflow

## 🎨 SCSS & Styling

### Color Palette System

All colors must be defined in `src/styles/_colors.scss`. This file contains:

- Primary, secondary, neutral color scales
- Success, warning, error colors
- Background and text colors
- Border colors
- Special purpose colors (links, focus, shadows)

**Enforced Rules:**

- ❌ No
  - hex colors,
  - rgb(),
  - rgba(),
  - hsl(),
  - hsla() outside the color palette
- ✅ All colors must use variables from `_colors.scss`
- ✅ Modern SCSS with `@use` instead of `@import`

### Example Usage:

```scss
@use '../styles/colors' as colors;

.my-component {
  background-color: colors.$primary-500;
  color: colors.$text-inverse;
  border: 1px solid colors.$border-medium;
}
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx      # Strongly typed button component
│   ├── Button.scss     # Component-specific styles
│   └── index.ts        # Component exports
├── hooks/              # Custom React hooks
│   ├── useCounter.ts   # Type-safe counter hook
│   └── index.ts        # Hook exports
├── styles/             # SCSS stylesheets
│   ├── _colors.scss    # Color palette (all colors defined here)
│   └── index.scss      # Global styles
├── types/              # TypeScript type definitions
│   ├── counter.ts      # Counter-related types
│   └── index.ts        # Type exports
├── utils/              # Utility functions
│   └── index.ts        # Type-safe utilities
├── assets/             # Static assets
├── App.tsx             # Main application component
├── App.scss            # App-specific styles
├── main.tsx            # Application entry point
├── index.scss          # Global entry styles
└── vite-env.d.ts       # Vite environment types
```

## 🛠️ Available Scripts

### Development

- `yarn dev` - Start development server
- `yarn build` - Build for production (includes TypeScript compilation)
- `yarn preview` - Preview production build

### Code Quality

- `yarn lint` - Run ESLint with TypeScript rules
- `yarn lint:fix` - Fix ESLint issues automatically
- `yarn lint:styles` - Run Stylelint on SCSS files
- `yarn lint:styles:fix` - Fix Stylelint issues automatically
- `yarn format` - Format code with Prettier
- `yarn format:check` - Check if code is properly formatted
- `yarn type-check` - Run TypeScript compiler without emitting files

## 🔧 TypeScript Configuration

This project uses strict TypeScript settings:

- `strict: true` - Enable all strict type checking options
- `noUnusedLocals: true` - Report unused local variables
- `noUnusedParameters: true` - Report unused parameters
- `noFallthroughCasesInSwitch: true` - Report fallthrough cases in switch statements
- `exactOptionalPropertyTypes: true` - Strict optional property types
- `noImplicitReturns: true` - Report missing return statements
- `noImplicitOverride: true` - Require explicit override keyword
- `noUncheckedIndexedAccess: true` - Include undefined in index signature results

## 🎯 Type Safety Examples

### Strongly Typed Components

```typescript
interface ButtonProps {
  children: ReactNode;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  // ... other props
}

function Button({
  children,
  onClick,
  variant = 'primary',
}: ButtonProps): JSX.Element {
  // Implementation
}
```

### Custom Hooks with Types

```typescript
interface UseCounterReturn {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  canIncrement: boolean;
  canDecrement: boolean;
}

function useCounter(options: UseCounterOptions): UseCounterReturn {
  // Implementation
}
```

### Environment Variables

```typescript
interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string;
  readonly VITE_APP_VERSION: string;
  readonly VITE_API_URL: string;
}
```

## 🔍 ESLint TypeScript Rules

The project includes comprehensive ESLint rules for TypeScript:

- `@typescript-eslint/no-unused-vars` - Prevent unused variables
- `@typescript-eslint/explicit-function-return-type` - Require explicit return types
- `@typescript-eslint/no-explicit-any` - Prevent use of `any` type
- `@typescript-eslint/prefer-const` - Prefer const over let when possible
- `@typescript-eslint/no-non-null-assertion` - Prevent non-null assertions

## 🚀 Getting Started

1. Install dependencies:

   ```bash
   yarn install
   ```

2. Start development server:

   ```bash
   yarn dev
   ```

3. Run type checking:

   ```bash
   yarn type-check
   ```

4. Build for production:
   ```bash
   yarn build
   ```

## 🎨 VS Code Integration

The project includes VS Code tasks for:

- **Start Development Server** - Run the dev server in background
- **TypeScript Type Check** - Run type checking
- **Build Production** - Build the project
- **Lint TypeScript** - Run ESLint
- **Fix Lint Issues** - Auto-fix ESLint issues
- **Format Code** - Run Prettier formatting
- **Check Code Format** - Check Prettier formatting
- **Lint Styles** - Run Stylelint on SCSS files
- **Fix Style Issues** - Auto-fix Stylelint issues

### VS Code Settings

The project includes settings for:

- Auto-format on save with Prettier
- Auto-fix ESLint and Stylelint issues on save
- SCSS language support
- Disabled built-in CSS/SCSS validation (uses Stylelint instead)

Access tasks via `Cmd+Shift+P` → "Tasks: Run Task"

## 📚 Learn More

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Vite Guide](https://vitejs.dev/guide/)
- [ESLint TypeScript Rules](https://typescript-eslint.io/rules/)
