# Basic App - Native iOS Mobile Application

A modern React Native + Expo iOS application with Apple Sign In, TanStack Query integration, shadcn/ui-inspired design system, and light/dark theme support.

## Features

✨ **Authentication**
- Apple Sign In / Sign Up
- Secure credential storage with AsyncStorage
- TanStack Query state management
- Automatic session persistence

🎨 **UI/UX**
- shadcn/ui-inspired component design
- Light and dark theme support
- Smooth fade animations
- Native iOS feel with Expo

🎯 **Core Features**
- Responsive layout
- Profile management
- Theme toggle with persistence
- Clean and modern interface

## Requirements

- Node.js 16+ 
- iOS 18+ (iPhone 16e compatible)
- Xcode 15+ (for building to device)
- macOS 12+

## Installation

1. **Clone or navigate to the project**
```bash
cd basic_app
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Install Expo CLI** (if not already installed)
```bash
npm install -g expo-cli
```

## Development

### Start Development Server
```bash
npm start
# or
yarn start
```

Then:
- Press `i` to run on iOS simulator
- Press `a` to run on Android simulator
- Press `w` to run on web
- Scan QR code with Expo Go app on a real device

### Run on iOS Device
```bash
npm run ios
```

### Build for iOS
```bash
eas build --platform ios
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Card.tsx
│   └── AppleSignInButton.tsx
├── screens/             # Main screens
│   ├── AuthScreen.tsx   # Sign In screen
│   └── HomeScreen.tsx   # Main app screen
├── hooks/               # Custom hooks & stores
│   ├── useAuthStore.ts  # Auth state (Zustand)
│   └── useThemeStore.ts # Theme state (Zustand)
├── theme/               # Theme configuration
│   ├── colors.ts        # shadcn/ui inspired colors
│   └── ThemeProvider.tsx # Theme context
├── types/               # TypeScript types
│   └── auth.ts
├── utils/               # Utility functions
│   ├── storage.ts       # AsyncStorage helper
│   └── helpers.ts
└── services/            # API services (optional)
```

## Configuration

### Apple Sign In

The app includes Apple Sign In configuration. Make sure your bundle ID matches your Apple Developer account:

In `app.json`:
```json
"ios": {
  "bundleIdentifier": "com.basicapp.ios"
}
```

### Theme Colors

Theme colors are defined in `src/theme/colors.ts` following shadcn/ui design patterns:
- Light theme (default)
- Dark theme (auto-detected or user-toggled)

## Apple Sign In Setup

1. **Create App ID** in Apple Developer:
   - Enable "Sign in with Apple" capability

2. **Configure in Xcode**:
   - Add "Sign in with Apple" capability
   - Select your Team ID

3. **Update bundle ID** in app.json to match your Developer account

## Authentication Flow

1. User sees Auth Screen
2. Tap "Sign In with Apple"
3. Credentials validated via Apple
4. User data stored securely in AsyncStorage
5. Redirected to Home Screen
6. Session persists across app restarts

## Features Implementation

### TanStack Query Integration
- State management for API calls
- Automatic caching and synchronization
- Query retry logic
- Can be extended with API endpoints

### Theme System  
- Light/dark mode toggle
- Persisted theme preference
- Context-based theme distribution
- shadcn/ui color palette

### Animations
- Screen fade-in animations
- Smooth transitions
- Native performance optimization

## Building for Production

### iOS Build

```bash
# Build for TestFlight
eas build --platform ios

# Build for App Store
eas build --platform ios --auto-submit
```

### Environment Variables
Create `.env` file:
```
APPLE_BUNDLE_ID=com.basicapp.ios
```

## Dependencies

- **expo**: Native app framework
- **react-native**: Core framework
- **@tanstack/react-query**: State management
- **zustand**: Lightweight store management
- **expo-apple-authentication**: Apple Sign In
- **nativewind**: Tailwind CSS for React Native
- **react-native-reanimated**: Advanced animations

## Troubleshooting

### Apple Sign In Not Working
- Verify bundle ID in app.json matches Developer account
- Check Apple Developer account has "Sign in with Apple" enabled
- Rebuild the app after configuration changes

### Theme Not Persisting
- Check AsyncStorage permissions
- Clear app cache and rebuild

### Animations Not Smooth
- Enable "Prefers reduced motion" settings check if needed
- Use react-native-reanimated for complex animations

## Contributing

Feel free to extend the project with:
- API integration
- Additional authentication methods
- More theme options
- Advanced animations
- Offline support

## License

MIT

## Support

For issues with:
- **Expo**: https://docs.expo.dev
- **React Native**: https://reactnative.dev
- **Apple Sign In**: https://developer.apple.com/sign-in-with-apple

---

Built with ❤️ for iOS development
