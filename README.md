# MyApp - Expo Router Navigation Demo

A React Native app built with Expo and Expo Router that demonstrates file-based navigation: a home screen, a profile page, nested settings screens, a dynamic route and custom "not found" screens.

## Features

- Home screen with links to the Profile and Settings screens
- Profile screen with a link back to Home
- Nested settings routes: a Settings screen that links to a Security Settings screen
- Security Settings screen with toggles for biometric login and two-factor authentication (local UI state only)
- Dynamic route `app/[user].tsx` that reads the `user` parameter from the URL and displays it
- Custom "not found" screens with a link back to Home or a Go Back button
- Stack navigator with a custom header style, and the splash screen kept visible until fonts are loaded
- Themed text and view components with light and dark color schemes, and a Jest snapshot test for `ThemedText`

## Tech Stack

- React Native 0.76 with Expo SDK 52
- Expo Router 4 (file-based routing)
- React 18.3
- TypeScript
- Jest with `jest-expo`

## Project Structure

```
.
├── app/
│   ├── _layout.tsx          # Root stack layout and splash screen handling
│   ├── index.tsx            # Home screen
│   ├── profile.tsx          # Profile screen
│   ├── [user].tsx           # Dynamic user route
│   ├── settings/
│   │   ├── index.tsx        # Settings screen
│   │   └── security.tsx     # Security settings (biometric and 2FA toggles)
│   ├── not-found.tsx        # Not found screen with a Go Back button
│   └── +not-found.tsx       # Expo Router fallback for unmatched routes
├── components/              # Themed UI components and their tests
├── constants/Colors.ts      # Light and dark color palettes
├── hooks/                   # Color scheme and theme color hooks
└── scripts/reset-project.js # Moves the starter code aside and creates a blank app directory
```

## Getting Started

### Prerequisites

- Node.js and npm
- Expo Go on a phone, or an Android emulator / iOS simulator

### Install and run

```bash
npm install
npx expo start
```

From the Expo output you can open the app in Expo Go, an Android emulator, an iOS simulator or a web browser.

## Available Scripts

- `npm start`: start the Expo development server
- `npm run android` / `npm run ios` / `npm run web`: start on a specific platform
- `npm test`: run the Jest tests in watch mode
- `npm run lint`: lint the project with `expo lint`
- `npm run reset-project`: move the current app code aside and start from a blank `app` directory

## Usage

- Start on the Home screen and use **Go to Profile** or **Go to Settings**.
- From Settings, open **Security Settings** to try the toggles.
- Open a path such as `/john` (for example on web) to see the dynamic `[user]` route display the parameter.
