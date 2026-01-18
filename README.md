# Issues Test App

A React Native application for managing and tracking issues with offline support, real-time synchronization, and a modern UI built with TypeScript.

## 📱 Overview

This is a mobile application that allows users to:
- View a list of issues with filtering capabilities
- View detailed information about each issue
- Update issue status and priority
- Work offline with automatic synchronization when online
- Track network status and sync state

## 🛠️ Technologies

### Core
- **React Native** (0.83.1) - Cross-platform mobile framework
- **React** (19.2.0) - UI library
- **TypeScript** (5.8.3) - Type-safe JavaScript

### Navigation
- **@react-navigation/native** (7.1.27) - Navigation library
- **@react-navigation/native-stack** (7.9.1) - Stack navigator
- **react-native-safe-area-context** (5.6.2) - Safe area handling
- **react-native-screens** (4.19.0) - Native screen components

### State Management & Data Fetching
- **@tanstack/react-query** (5.90.18) - Server state management, caching, and synchronization
- **@react-native-async-storage/async-storage** (2.2.0) - Local data persistence

### Network & Offline Support
- **@react-native-community/netinfo** (11.4.1) - Network state detection
- Custom offline-first architecture with AsyncStorage

### UI & Styling
- **react-native-svg** (15.15.1) - SVG support
- **react-native-svg-transformer** (1.5.2) - SVG transformer for Metro
- **date-fns** (4.1.0) - Date manipulation and formatting
- Custom typography system with Outfit font family

### Development Tools
- **babel-plugin-module-resolver** (5.0.2) - Path aliases
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 📁 Project Structure

```
src/
├── api/                    # API layer
│   ├── issues/            # Issues API endpoints, hooks, and types
│   │   ├── issues.api.ts  # API functions
│   │   ├── issues.hooks.ts # React Query hooks
│   │   ├── issues.keys.ts  # Query keys
│   │   └── issues.types.ts # TypeScript types
│   └── index.ts           # API exports
│
├── constants/             # App-wide constants
│   ├── colors.ts         # Color palette
│   ├── fonts.ts          # Font family definitions
│   ├── navigation.ts     # Navigation route names
│   └── typography.ts     # Typography styles
│
├── features/              # Feature-based modules
│   ├── home/             # Home screen feature
│   │   ├── components/   # Feature-specific components
│   │   ├── screens/      # Screen components
│   │   └── utils/        # Feature utilities
│   └── issueDetails/     # Issue details feature
│       ├── components/   # Feature-specific components
│       ├── hooks/        # Feature-specific hooks
│       └── screens/      # Screen components
│
├── hooks/                 # Global hooks
│   └── useNetInfo.ts     # Network status hook
│
├── mocks/                 # Mock data and server
│   ├── mockData.ts       # Mock issue data
│   └── mockServer.ts    # Local mock server
│
├── navigation/            # Navigation configuration
│   ├── nestedNavigators/ # Nested navigators
│   ├── navigationRef.ts  # Navigation ref
│   └── RootNavigator.tsx # Root navigator
│
├── providers/             # Context providers
│   └── ReactQueryProvider.tsx # React Query provider
│
├── shared/                # Shared components and utilities
│   ├── components/       # Reusable components
│   │   └── UI/          # UI components (Button, Typography, etc.)
│   └── themes/          # App themes
│
├── types/                 # TypeScript type definitions
│   ├── navigation.ts     # Navigation types
│   ├── svg.d.ts         # SVG module declarations
│   └── typography.ts     # Typography types
│
└── utils/                 # Utility functions
    ├── dates.ts          # Date formatting utilities
    ├── issuesStorage.ts  # AsyncStorage wrapper for issues
    ├── queryClient.ts    # React Query client configuration
    ├── renderPriorityIcon.tsx # Priority icon renderer
    ├── renderStatusIcon.tsx   # Status icon renderer
    ├── responsive-sizes.ts   # Responsive sizing utilities
    └── storage.ts        # Generic storage utilities
```

## 🎨 Features

### Issue Management
- **List View**: Display all issues with filtering by status (All, Open, Closed)
- **Issue Cards**: Show issue status, priority, title, description, and last update time
- **Details View**: View and edit issue status and priority
- **Visual Indicators**: Progress bars showing opened vs closed issues ratio

### Offline Support
- **Automatic Caching**: All issues are cached in AsyncStorage on first load
- **Offline Mode**: Full functionality when offline - view and edit issues locally
- **Sync Status**: Visual indicators showing sync state (Synchronized, Pending Sync, Offline Mode)
- **Auto Sync**: Changes sync automatically when connection is restored

### Network Awareness
- **Status Detection**: Real-time network status monitoring
- **Smart Sync**: Automatic synchronization based on network availability
- **Pending State**: Tracks pending changes when offline

### UI/UX
- **Custom Typography**: Outfit font family with predefined styles
- **Responsive Design**: Adaptive sizing for different screen sizes
- **Search Functionality**: Search input with focus states and error handling
- **Loading States**: Skeleton placeholders and loading indicators
- **Error Handling**: User-friendly error messages

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20
- React Native development environment set up
- iOS: Xcode and CocoaPods
- Android: Android Studio and Android SDK

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd issuesTestApp
```

2. Install dependencies:
```bash
npm install
```

3. Install iOS dependencies (iOS only):
```bash
cd ios && pod install && cd ..
```

### Running the App

#### iOS
```bash
npm run ios
```

#### Android
```bash
npm run android
```

#### Start Metro Bundler
```bash
npm start
```

## 🔧 Configuration

### Path Aliases

The project uses path aliases for cleaner imports:

- `@/*` → `src/*`
- `@icons/*` → `assets/icons/*`
- `@images/*` → `assets/images/*`
- `@animations/*` → `assets/animations/*`

Configured in:
- `tsconfig.json` (TypeScript)
- `babel.config.js` (Babel)
- `metro.config.js` (Metro bundler)

### Fonts

Custom fonts (Outfit family) are configured in:
- `react-native.config.js` - Asset linking
- `src/constants/fonts.ts` - Font family definitions
- `src/constants/typography.ts` - Typography styles

### Mock Server

In development mode (`__DEV__`), the app uses a local mock server instead of making real API calls. The mock server is located in `src/mocks/mockServer.ts` and provides simulated API responses for testing.

## 📱 Screens

### Home Screen
- Displays list of issues
- Filter by status (All, Open, Closed)
- Search functionality
- Visual indicator showing opened/closed ratio
- Issue count and statistics

### Issue Details Screen
- View issue details
- Edit status (Open/Closed)
- Edit priority (Low/Medium/High)
- Network sync status indicator
- Save changes with visual feedback

## 🏗️ Architecture

### Feature-Based Structure
The project follows a feature-based architecture where each feature is self-contained with its own components, screens, hooks, and utilities.

### State Management
- **Server State**: Managed by TanStack Query (React Query)
- **Local State**: React hooks (useState, useMemo, etc.)
- **Offline Storage**: AsyncStorage for persistence

### Data Flow
1. Components use React Query hooks to fetch/update data
2. Hooks check network status and route to API or AsyncStorage
3. On success, data is cached in AsyncStorage
4. React Query handles caching, refetching, and synchronization

### Offline Strategy
- **Online**: Fetch from API → Save to AsyncStorage → Display
- **Offline**: Load from AsyncStorage → Display
- **Updates**: Save locally → Sync when online

## 🧪 Testing

Run tests:
```bash
npm test
```

## 📝 Code Style

The project uses:
- **ESLint** for linting
- **Prettier** for code formatting
- **TypeScript** strict mode for type safety

## 🔐 Environment

The app uses environment detection:
- `__DEV__` flag for development mode
- Mock server enabled in development
- Production API endpoints configured for production

## 📦 Build

### iOS
```bash
cd ios && pod install && cd ..
npm run ios
```

### Android
```bash
npm run android
```

## 🤝 Contributing

1. Follow the existing code structure
2. Use TypeScript for all new code
3. Follow the feature-based architecture
4. Add proper TypeScript types
5. Test offline functionality

---

Made by Vladyslav Khrushchov
