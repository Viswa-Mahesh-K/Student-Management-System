# React + Vite

## API configuration

The frontend uses `VITE_API_BASE_URL` as the API base URL, including `/api`.
If it is not set, local development uses `http://localhost:5000/api` and
production uses `/api`. The Vercel configuration proxies `/api/*` to the
deployed Render backend and rewrites frontend routes to `index.html`; update
`vercel.json` if the backend host changes. Leave `VITE_API_BASE_URL` unset for
this proxy setup. If calling a separately hosted API directly instead, set
that variable in the frontend hosting environment and configure backend CORS
for the frontend origin.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
