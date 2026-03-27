# Custom Project (frontend)

React 19, Vite, TypeScript, and Tailwind CSS. This repository is **frontend only** (no Express, database, or server APIs).

## Scripts

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # serve the production build
```

The marketing home page loads images from Unsplash URLs defined in `src/constants/siteImages.ts`. Replace those with your own assets or paths under `public/` if you prefer self-hosted files.

The `/admin/*` routes use **localStorage** for a simple demo login; there is no backend.
