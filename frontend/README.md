# React + Vite

## API configuration

The frontend uses `VITE_API_BASE_URL` as the API base URL, including `/api`.
If it is not set, local development uses `http://localhost:5000/api`, while a
production build uses `/api` (for a same-origin API or reverse proxy). For a
separately deployed backend, set `VITE_API_BASE_URL` in the frontend hosting
environment to its URL including `/api` (for example,
`https://your-backend.example.com/api`) and rebuild/redeploy the frontend.
Set the backend's `CLIENT_URL` to the frontend's origin so requests with
credentials are allowed by CORS, and set `NODE_ENV=production` on the backend
so auth cookies work across HTTPS domains.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
