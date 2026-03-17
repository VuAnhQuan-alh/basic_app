# Getting Started Guide

## Quick Start

### 1️⃣ Installation
```bash
# Navigate to project
cd basic_app

# Install all dependencies
npm install
```

### 2️⃣ Start Development
```bash
# Start Expo dev server
npm start

# In another terminal, run on iOS:
npm run ios
```

### 3️⃣ Test Apple Sign In
1. App opens to Auth Screen
2. Tap "Sign In with Apple"
3. Use your Apple ID or iCloud account
4. View profile information on Home Screen
5. Toggle dark mode to see theme switching

---

## Configuration Steps

### For Real Device Testing on iPhone

#### Prerequisites
- Mac with Xcode installed
- Physical iPhone 16 or later (iOS 18+)
- Apple Developer account
- iPhone connected to Mac

#### Steps

1. **Update Bundle ID** in `app.json`:
```json
"ios": {
  "bundleIdentifier": "com.yourname.basicapp"
}
```

2. **Run on device**:
```bash
npm run ios
```

3. **Trust Developer Certificate**:
   - Go to Settings → General → VPN & Device Management
   - Trust your developer certificate

4. **Enable Sign in with Apple**:
   - In Xcode, select your project
   - Targets → Basic App → Signing & Capabilities
   - Add capability: "Sign in with Apple"

---

## Project Architecture

### Authentication Flow
```
AuthScreen
    ↓
Apple Sign In (via expo-apple-authentication)
    ↓
useAuthStore (Zustand) - stores user + token
    ↓
AsyncStorage - persists session
    ↓
HomeScreen (if authenticated)
```

### Theme System
```
useThemeStore (Zustand)
    ↓
theme preference (light/dark)
    ↓
ThemeProvider (React Context)
    ↓
All child components access via useTheme()
```

### State Management
- **Zustand**: For auth and theme (lightweight, performant)
- **TanStack Query**: For async data fetching (prepared for API integration)
- **AsyncStorage**: For persistence

---

## Extending the Application

### Adding API Integration

1. **Extend ApiService** (`src/services/api.ts`):
```typescript
async getUserProfile() {
  return this.get('/api/user/profile');
}
```

2. **Use with TanStack Query**:
```typescript
const { data } = useQuery({
  queryKey: ['userProfile'],
  queryFn: () => apiService.getUserProfile(),
});
```

### Adding New Screens

1. Create new file in `src/screens/`
2. Import in `App.tsx`
3. Add navigation logic

Example:
```typescript
// src/screens/SettingsScreen.tsx
import { useTheme } from '../theme/ThemeProvider';

export default function SettingsScreen() {
  const { theme } = useTheme();
  // Your screen content
}
```

### Creating Custom Components

1. Create in `src/components/`
2. Export from `src/components/index.ts`
3. Use throughout app

---

## Environment Variables

### Setting Up Env Variables

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Edit `.env` with your values:
```
APPLE_BUNDLE_ID=com.yourcompany.basicapp
APPLE_TEAM_ID=XXXXXXXXXX
```

3. Access in code:
```typescript
const bundleId = process.env.EXPO_PUBLIC_APPLE_BUNDLE_ID;
```

> Note: Use `EXPO_PUBLIC_` prefix for variables accessible in app

---

## Debugging

### Use Expo DevTools

```bash
# Start with debugger
npm start

# Press 'd' in terminal for debug options
```

### React Native Debugger

1. Install: https://github.com/jhen0409/react-native-debugger
2. Run: `open "rndebugger://set-debugger-loc?host=localhost&port=8081"`

### Console Logs
```typescript
console.log('Debug message'); // See in terminal
```

---

## Common Issues & Solutions

### ❌ Apple Sign In fails
**Solution**: 
- Check bundle ID matches Developer account
- Ensure "Sign in with Apple" capability is enabled
- Rebuild app: `npm start -- --clear`

### ❌ Theme doesn't persist
**Solution**: 
- Check AsyncStorage permissions
- Clear app cache and data
- Verify `useThemeStore.initialize()` is called in App.tsx

### ❌ Build fails
**Solution**:
```bash
# Clear and reinstall
rm -rf node_modules
npm install

# Clear cache
npm start -- --clear
```

---

## Testing Checklist

Before deploying to TestFlight/App Store:

- [ ] Test Apple Sign In flow
- [ ] Verify user data displays correctly  
- [ ] Test theme toggle works
- [ ] Test sign out functionality
- [ ] Verify animations are smooth
- [ ] Test on actual device (iPhone 16)
- [ ] Check both light and dark modes
- [ ] Test app resumption from background

---

## Production Build

### Prepare for App Store

1. Update version in `app.json`:
```json
"version": "1.0.0"
```

2. Build with EAS:
```bash
eas build --platform ios --auto-submit
```

3. Monitor build in Expo dashboard
4. TestFlight testing
5. Submit to App Store

### Performance Optimization

- Use `React.memo` for components
- Optimize re-renders with `useDeferredValue`
- Lazy load screens if needed
- Monitor bundle size

---

## Resources

- 📚 [Expo Documentation](https://docs.expo.dev)
- 📚 [React Native Docs](https://reactnative.dev)
- 📚 [TanStack Query](https://tanstack.com/query/latest)
- 📚 [Zustand](https://github.com/pmndrs/zustand)
- 🍎 [Apple Sign In Guide](https://developer.apple.com/sign-in-with-apple)

---

## Support

Need help? Check:
1. Error messages in terminal
2. Console logs in Expo DevTools
3. Official documentation links above
4. GitHub issues (if using version control)

Happy coding! 🚀
