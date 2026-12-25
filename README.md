# ShopEasy User UI - static website

A plain **frontend-only** version of the ShopEasy User module. No backend, no API calls, no login check.

- Every form checks its fields: email, 10-digit mobile, names, password strength, address, 6-digit codes.
- Nothing is sent or saved. Data typed on a page stays on that page until you leave or refresh it.
- Every place where the real app will call the backend is marked with a `// TODO (next update)` comment.

## Run it

```bash
npm install      # first time only: downloads React, Vite, Leaflet into node_modules
npm run dev      # opens on http://localhost:5173
```

`npm run build` creates the production files in `dist/`.

## Screens

Log in · Register (terms checkbox) · Forgot password (2 steps) · Profile (photo preview, verify email, edit details,
change password, privacy, delete account) · Addresses (map pin, up to 10, edit, set default, delete) ·
Size & beauty (gender-based sizes, hair, beard, skin) · Preferences · Admin (sample users) · Privacy Policy · Terms of Use

## Tech stack

| Area | Technology | Version |
|---|---|---|
| UI library | React | 19 |
| Build tool / dev server | Vite + @vitejs/plugin-react | 7 |
| Routing | React Router (react-router-dom) | 7 |
| Maps | Leaflet + react-leaflet, OpenStreetMap tiles, Nominatim address lookup | 1.9 / 5 |
| Location | Browser Geolocation API | - |
| Validation | src/validation.js | - |
| Styling | Plain CSS | - |

Map tiles and address lookup need an internet connection.

## Folder structure

```
user-ui/
├── index.html, package.json, package-lock.json, vite.config.js
└── src/
    ├── main.jsx, App.jsx        entry point and routes
    ├── styles.css
    ├── validation.js            field rules for every form
    ├── labels.js                code -> readable label (SLIM -> "Slim")
    ├── data/styleOptions.js     size & beauty choices per gender
    ├── components/              Navbar, Footer, Avatar, PasswordStrength, FieldError
    └── pages/                   Login, Register, ForgotPassword, Profile, Addresses, StyleProfile,
                                 Preferences, Admin, Privacy, Terms
```
