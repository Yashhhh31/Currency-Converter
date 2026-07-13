# Currency Converter

A sleek React + Vite currency converter that lets users convert amounts between currencies using live exchange-rate data from a public API.

## Features

- Convert between many supported currencies
- Swap currencies with one click
- Modern glassmorphism-inspired UI
- Loading and error states for smoother feedback
- Responsive layout for desktop and mobile

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- JavaScript

## Getting Started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the development server

   ```bash
   npm run dev
   ```

3. Open the local URL shown in the terminal

## Available Scripts

- `npm run dev` — start the development server
- `npm run build` — build the app for production
- `npm run preview` — preview the production build
- `npm run lint` — run the linter

## Project Structure

- `src/App.jsx` — main converter UI and conversion logic
- `src/component/InputBox.jsx` — reusable currency/amount input component
- `src/hooks/useCurrencyInfo.js` — custom hook for fetching currency rate data

## Notes

The app fetches currency data from a public API and is intended for demo and learning purposes rather than financial trading use.
