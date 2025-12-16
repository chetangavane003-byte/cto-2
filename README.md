# RnFirebaseApp

React Native (iOS/Android) app scaffold with:

- TypeScript
- Firebase (Auth, Firestore, Storage) via the Firebase JS SDK
- React Navigation (native stack)
- Basic theme system (light/dark via system color scheme)

## Prerequisites

Follow the official React Native environment setup guide:
https://reactnative.dev/docs/set-up-your-environment

## Environment variables

This project loads Firebase config from `.env` (via `react-native-dotenv`).

1. Copy the example file:

```sh
cp .env.example .env
```

2. Fill in your Firebase values (Firebase Console → Project settings → General → Your apps → Web app config).

## Install

```sh
npm install
```

### iOS (pods)

```sh
bundle install
bundle exec pod install --project-directory=ios
```

## Run

Start Metro:

```sh
npm start
```

### Android

```sh
npm run android
```

### iOS

```sh
npm run ios
```

## Project structure

- `src/screens` – placeholder screens wired into navigation
- `src/components` – reusable UI primitives
- `src/services/firebase.ts` – Firebase initialization + exported `firebaseAuth`, `firestore`, `storage`
- `src/theme` – simple theme tokens + `ThemeProvider`
- `src/navigation` – root navigator + route types

## Notes

- The app initializes Firebase on startup (`src/services/firebase.ts`).
- Placeholder screens are reachable from the Home screen via React Navigation.
