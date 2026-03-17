# Project Structure Overview

```
basic_app/
├── src/
│   ├── components/
│   │   ├── Button.tsx              # Primary button component
│   │   ├── Input.tsx               # Text input component
│   │   ├── Card.tsx                # Card container component
│   │   ├── AppleSignInButton.tsx    # Apple Sign In button
│   │   └── index.ts                # Component exports
│   │
│   ├── screens/
│   │   ├── AuthScreen.tsx          # Authentication screen
│   │   └── HomeScreen.tsx          # Main app screen
│   │
│   ├── hooks/
│   │   ├── useAuthStore.ts         # Auth state management (Zustand)
│   │   └── useThemeStore.ts        # Theme state management (Zustand)
│   │
│   ├── theme/
│   │   ├── colors.ts               # shadcn/ui color definitions
│   │   └── ThemeProvider.tsx        # Theme context provider
│   │
│   ├── services/
│   │   └── api.ts                  # API service layer
│   │
│   ├── utils/
│   │   ├── storage.ts              # AsyncStorage helper
│   │   └── helpers.ts              # Utility functions
│   │
│   ├── constants/
│   │   └── theme.ts                # Design system constants
│   │
│   └── types/
│       └── auth.ts                 # TypeScript type definitions
│
├── assets/
│   ├── icon.png                    # App icon
│   ├── splash.png                  # Splash screen
│   └── favicon.png                 # Web favicon
│
├── App.tsx                         # Main app component
├── app.json                        # Expo configuration
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── babel.config.js                 # Babel configuration
├── .gitignore                      # Git ignore patterns
├── .env.example                    # Environment template
│
├── README.md                       # Project documentation
├── GETTING_STARTED.md              # Setup guide
└── DEVELOPMENT.md                  # Development guide
```

## Key Files Explained

### Configuration Files
- **app.json**: Expo configuration with bundle ID, iOS settings, plugins
- **package.json**: Project dependencies and scripts
- **tsconfig.json**: TypeScript compiler settings with path aliases
- **babel.config.js**: JavaScript transpilation configuration

### Core Application
- **App.tsx**: Main app entry point with QueryClient setup
- **ThemeProvider.tsx**: Theme context setup
- **useAuthStore.ts**: Authentication state management with Apple Sign In

### UI Components
- **Button**: Customizable button with variants (primary, secondary, destructive)
- **Input**: Text input with validation and error states
- **Card**: Container component with theme-aware styling
- **AppleSignInButton**: Specialized button for Apple Sign In

### Screens
- **AuthScreen**: Initial screen with Apple Sign In flow
- **HomeScreen**: Main app screen after authentication

### Data Management
- **useAuthStore**: Zustand store for authentication
- **useThemeStore**: Zustand store for theme preferences
- **apiService**: Service for API calls with TanStack Query

---

## File Tree Commands

### View Full Structure
```bash
tree -L 3 -I 'node_modules'
```

### Create New Component
```bash
# Add to src/components/YourComponent.tsx
# Export from src/components/index.ts
```

### Add New Screen
```bash
# Create src/screens/YourScreen.tsx
# Import in App.tsx
```

---

## Key Technologies

| Technology | Purpose | File(s) |
|-----------|---------|---------|
| Expo | React Native framework | app.json, babel.config.js |
| React Native | Native iOS app | App.tsx, screens/, components/ |
| TypeScript | Type safety | tsconfig.json, *.tsx files |
| Zustand | State management | hooks/useAuthStore.ts, useThemeStore.ts |
| TanStack Query | Async state management | App.tsx, services/api.ts |
| Apple Authentication | Sign In | components/AppleSignInButton.tsx |
| AsyncStorage | Persistence | utils/storage.ts, hooks/ |
| NativeWind | Tailwind for React Native | babel.config.js |

---

## Module Path Aliases

For cleaner imports, use these aliases (configured in tsconfig.json):

```typescript
// Instead of:
import { Button } from '../../../components/Button';

// Use:
import { Button } from '@components';
import { useAuthStore } from '@hooks/useAuthStore';
import { apiService } from '@services/api';
import { useTheme } from '@theme/ThemeProvider';
import { cn } from '@utils/helpers';
```

---

## Development Workflow

1. **Create Component** → `src/components/MyComponent.tsx`
2. **Export Component** → Add to `src/components/index.ts`
3. **Use Component** → Import via `@components` alias
4. **Style Component** → Use theme via `useTheme()` hook
5. **Add Logic** → Create hook in `src/hooks/` if needed
6. **Test** → Run on device with `npm run ios`

---

## Common File Operations

### Add New Dependency
```bash
npm install package-name
```

### Add TypeScript Types
```bash
npm install --save-dev @types/package-name
```

### Update Configuration
```bash
# Modify app.json, babel.config.js, tsconfig.json as needed
# Rebuild app after major config changes
npm start -- --clear
```

---

## Important Notes

⚠️ **Before Building:**
- ✅ Update Bundle ID in app.json
- ✅ Configure Apple Sign In capability
- ✅ Update environment variables in .env
- ✅ Test on actual device

✨ **Design Principles:**
- shadcn/ui inspired component design
- Automatic light/dark mode support
- TypeScript for type safety throughout
- Zustand for lean state management
- TanStack Query for data synchronization

---

For detailed setup instructions, see [GETTING_STARTED.md](./GETTING_STARTED.md)
For development patterns, see [DEVELOPMENT.md](./DEVELOPMENT.md)
For project overview, see [README.md](./README.md)
