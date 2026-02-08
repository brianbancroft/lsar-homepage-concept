# AGENTS.md

## Project

This is the homepage for Ladysmith LSAR (Land Search and Rescue). Built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

## UI Components

### Shadcn (Primary component library)

- Use [shadcn/ui](https://ui.shadcn.com/) for structured UI components (buttons, cards, dialogs, forms, etc.)
- Components are installed to `@/components/ui`
- Utility functions are in `@/lib/utils.ts`
- Config: `components.json` (style: new-york, base color: neutral)
- Install new components via: `npx shadcn@latest add <component>`

### React Bits (Primary for animations and interactive effects)

- Use [React Bits](https://reactbits.dev/) for animations, text effects, backgrounds, and interactive UI elements
- Prefer React Bits over custom animation code for things like:
  - Text animations and effects
  - Background effects and patterns
  - Scroll-based animations
  - Interactive hover/click effects
  - Transitions and motion

### Guidelines

- **Shadcn** for structural components (layout, forms, navigation, data display)
- **React Bits** for visual flair (animations, effects, transitions, backgrounds)
- Do not install other UI component libraries without explicit approval
- Use Tailwind CSS for custom styling; avoid writing raw CSS unless necessary
