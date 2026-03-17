# Development Tips & Patterns

## Component Usage Examples

### Button Component
```typescript
import { Button } from '@components';

// Basic
<Button title="Click me" onPress={() => alert('Clicked!')} />

// With variants
<Button 
  title="Delete" 
  variant="destructive"
  onPress={handleDelete}
/>

// Loading state
<Button 
  title="Save"
  loading={isSaving}
  onPress={handleSave}
/>

// Different sizes
<Button title="Small" size="sm" onPress={() => {}} />
<Button title="Medium" size="md" onPress={() => {}} />
<Button title="Large" size="lg" onPress={() => {}} />
```

### Input Component
```typescript
import { Input } from '@components';

const [email, setEmail] = useState('');

<Input
  label="Email"
  placeholder="you@example.com"
  value={email}
  onChangeText={setEmail}
  keyboardType="email-address"
  error={emailError}
/>
```

### Card Component
```typescript
import { Card } from '@components';

<Card>
  <Text>Card Content</Text>
</Card>
```

### Using Theme
```typescript
import { useTheme } from '@theme/ThemeProvider';

function MyComponent() {
  const { theme, isDark } = useTheme();
  
  return (
    <View style={{ backgroundColor: theme.background }}>
      <Text style={{ color: theme.foreground }}>
        I adapt to {isDark ? 'dark' : 'light'} mode
      </Text>
    </View>
  );
}
```

---

## Authentication Patterns

### Check Auth Status
```typescript
import { useAuthStore } from '@hooks/useAuthStore';

function MyComponent() {
  const { isAuthenticated, user, isLoading } = useAuthStore();
  
  if (isLoading) return <Loading />;
  if (!isAuthenticated) return <LoginPrompt />;
  
  return <UserProfile name={user?.name} />;
}
```

### Sign In Flow
```typescript
const { signInWithApple, error } = useAuthStore();

async function handleSignIn() {
  try {
    await signInWithApple();
    // Navigation happens automatically
  } catch (err) {
    console.error('Sign in failed:', err);
  }
}
```

### Sign Out
```typescript
const { signOut } = useAuthStore();

await signOut();
// App returns to Auth screen
```

---

## Data Fetching with TanStack Query

### Basic Query
```typescript
import { useQuery } from '@tanstack/react-query';
import { apiService } from '@services/api';

function UserProfile() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['user'],
    queryFn: () => apiService.get('/api/user'),
  });

  if (isLoading) return <Loading />;
  if (error) return <Error message={error.message} />;
  
  return <Profile user={data} />;
}
```

### Mutation (Create/Update/Delete)
```typescript
import { useMutation } from '@tanstack/react-query';

function UpdateUserName() {
  const mutation = useMutation({
    mutationFn: (name: string) =>
      apiService.put('/api/user', { name }),
  });

  return (
    <Button
      title="Update"
      loading={mutation.isPending}
      onPress={() => mutation.mutate('New Name')}
    />
  );
}
```

---

## Theme System

### Create Custom Theme Hook
```typescript
function useCustomTheme() {
  const { theme, isDark } = useTheme();
  
  return {
    ...theme,
    brandColor: isDark ? '#00ff00' : '#0000ff',
  };
}
```

### Conditional Styling
```typescript
const { theme } = useTheme();

const dynamicStyle = {
  backgroundColor: theme.background,
  borderColor: theme.border,
  color: theme.foreground,
};
```

---

## State Management

### Using Zustand Store
```typescript
import { useAuthStore } from '@hooks/useAuthStore';

const { user, isAuthenticated } = useAuthStore();

// Subscribe to changes
const unsubscribe = useAuthStore.subscribe(
  (state) => state.user,
  (user) => console.log('User changed:', user)
);
```

### Create Custom Store
```typescript
import { create } from 'zustand';

interface NotificationState {
  messages: string[];
  addMessage: (msg: string) => void;
  clearMessages: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  messages: [],
  addMessage: (msg) => 
    set((state) => ({ messages: [...state.messages, msg] })),
  clearMessages: () => set({ messages: [] }),
}));
```

---

## Styling Approach

### Using Theme Colors
```typescript
import { useTheme } from '@theme/ThemeProvider';

const styles = StyleSheet.create({
  // Static styles
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
});

// Dynamic styles in component
function DynamicComponent() {
  const { theme } = useTheme();
  
  return (
    <View style={[
      styles.container,
      { backgroundColor: theme.background }
    ]} />
  );
}
```

### Using Style Constants
```typescript
import { SPACING, BORDER_RADIUS, SHADOW } from '@constants/theme';

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOW.md,
  },
});
```

---

## Animation Patterns

### Fade In Animation
```typescript
import { Animated } from 'react-native';

function FadeInView({ children }: { children: React.ReactNode }) {
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      {children}
    </Animated.View>
  );
}
```

### Slide Animation
```typescript
const slideAnim = useState(new Animated.Value(100))[0];

Animated.timing(slideAnim, {
  toValue: 0,
  duration: 300,
  useNativeDriver: true,
}).start();

<Animated.View 
  style={{ 
    transform: [{ translateY: slideAnim }] 
  }} 
/>
```

---

## Error Handling

### Try-Catch Pattern
```typescript
async function handleSignIn() {
  try {
    await signInWithApple();
  } catch (error) {
    if (error instanceof Error) {
      setError(error.message);
    }
  }
}
```

### Error Boundary
```typescript
function SafeComponent() {
  const { error, setError } = useAuthStore();

  if (error) {
    return (
      <View style={{ backgroundColor: 'red' }}>
        <Text>{error}</Text>
        <Button
          title="Dismiss"
          onPress={() => setError(null)}
        />
      </View>
    );
  }

  return <YourComponent />;
}
```

---

## Performance Tips

1. **Memoize Components**
```typescript
import { memo } from 'react';

const UserCard = memo(({ user }: { user: User }) => {
  return <View>{/* ... */}</View>;
});
```

2. **Use FlatList for Lists**
```typescript
import { FlatList } from 'react-native';

<FlatList
  data={users}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <UserCard user={item} />}
/>
```

3. **Lazy Load Components**
```typescript
const HeavyComponent = lazy(() => import('./HeavyComponent'));

<Suspense fallback={<Loading />}>
  <HeavyComponent />
</Suspense>
```

---

## Asset Management

### Images
```typescript
// Store in assets/images/
// Reference:
<Image
  source={require('../../../assets/images/logo.png')}
  style={{ width: 100, height: 100 }}
/>
```

### Icons
```typescript
// Use react-native-svg or expo-icons
import { MaterialIcons } from '@expo/vector-icons';

<MaterialIcons name="logout" size={24} color="black" />
```

---

## Testing

### Unit Test Example
```typescript
// __tests__/utils/helpers.test.ts
import { cn } from '@utils/helpers';

describe('cn utility', () => {
  it('should join classes', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c');
  });

  it('should filter falsy values', () => {
    expect(cn('a', false, 'b', null, 'c')).toBe('a b c');
  });
});
```

---

## Best Practices

✅ **Do:**
- Use TypeScript for type safety
- Keep components small and focused
- Use hooks for logic extraction
- Store sensitive data securely
- Handle errors gracefully
- Add loading states
- Optimize re-renders

❌ **Avoid:**
- Large monolithic components
- Prop drilling (use context)
- Storing sensitive data in Redux/Zustand
- Inline functions in render
- Unnecessary re-renders
- Magic strings/numbers

---

## Useful Commands

```bash
# Start dev server
npm start

# Run on iOS simulator
npm run ios

# Run on device
eas build --platform ios

# Build for production
eas build --platform ios --auto-submit

# Clear everything
npm start -- --clear

# Lint code
npm run lint

# Type check
tsc --noEmit
```

Happy coding! 🎉
