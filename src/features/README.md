# Feature modules

This folder contains domain modules for the financial app.

Conventions:
- Keep route files in `src/app/*/page.tsx` as thin wrappers.
- Put screen composition in `*-screen.tsx`.
- Keep domain-specific UI under each feature `components/`.
- Add business logic in future folders like `hooks/`, `services/`, and `types.ts`.
