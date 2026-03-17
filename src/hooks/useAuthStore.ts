import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, AuthState } from '../types/auth';
import * as AppleAuthentication from 'expo-apple-authentication';
import { apiService } from '../services/api';

const STORAGE_USER_KEY = 'user';
const STORAGE_ACCESS_TOKEN_KEY = 'accessToken';

interface AppleSignInResponse {
  accessToken: string;
  tokenType: 'Bearer';
  user: User;
}

interface MeResponse {
  user: User;
}

interface AuthStoreState extends AuthState {
  signInWithApple: () => Promise<void>;
  signInAsDev: () => void;
  signOut: () => Promise<void>;
  initialize: () => Promise<void>;
  setError: (error: string | null) => void;
}

function getAppleErrorMessage(error: any) {
  switch (error?.code) {
    case 'ERR_REQUEST_CANCELED':
      return null;
    case 'ERR_REQUEST_UNKNOWN':
      return 'Apple Sign In thất bại do cấu hình iOS chưa hoàn chỉnh. Hãy kiểm tra bundle ID, capability Sign In with Apple, rồi build lại app.';
    case 'ERR_REQUEST_FAILED':
      return 'Không thể kết nối tới Apple Sign In. Hãy thử lại trên thiết bị thật đã đăng nhập Apple ID.';
    default:
      return error?.message || 'Đăng nhập với Apple thất bại';
  }
}

function buildUserFromCredential(credential: AppleAuthentication.AppleAuthenticationCredential) {
  const givenName = credential.fullName?.givenName ?? undefined;
  const familyName = credential.fullName?.familyName ?? undefined;
  const fullName = [givenName, familyName].filter(Boolean).join(' ').trim();

  return {
    id: credential.user,
    email: credential.email ?? '',
    name: fullName || credential.email || 'Apple User',
    givenName,
    familyName,
    identityToken: credential.identityToken || undefined,
  } satisfies User;
}

export const useAuthStore = create<AuthStoreState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  signInWithApple: async () => {
    set({ isLoading: true, error: null });
    try {
      const isAvailable = await AppleAuthentication.isAvailableAsync();

      if (!isAvailable) {
        throw new Error('Apple Sign In không khả dụng trên thiết bị hoặc môi trường hiện tại');
      }

      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      const previousUserJson = await AsyncStorage.getItem(STORAGE_USER_KEY);
      const previousUser = previousUserJson ? (JSON.parse(previousUserJson) as User) : null;

      const currentUser = buildUserFromCredential(credential);
      const user: User = {
        ...previousUser,
        ...currentUser,
        email: currentUser.email || previousUser?.email || '',
        name: currentUser.name !== 'Apple User' ? currentUser.name : previousUser?.name || 'Apple User',
        givenName: currentUser.givenName || previousUser?.givenName,
        familyName: currentUser.familyName || previousUser?.familyName,
      };

      if (!user.identityToken) {
        throw new Error('Apple identity token is missing');
      }

      const response = await apiService.post<AppleSignInResponse>('/api/auth/apple', {
        identityToken: user.identityToken,
        user,
      });

      await AsyncStorage.multiSet([
        [STORAGE_USER_KEY, JSON.stringify(response.user)],
        [STORAGE_ACCESS_TOKEN_KEY, response.accessToken],
      ]);

      set({
        user: response.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error: any) {
      const message = getAppleErrorMessage(error);

      if (!message) {
        set({ isLoading: false });
      } else {
        set({
          error: message,
          isLoading: false,
        });
      }
    }
  },

  signInAsDev: () => {
    if (!__DEV__) {
      return;
    }

    set({
      user: {
        id: 'dev-user',
        email: 'dev@local.app',
        name: 'Dev User',
        givenName: 'Dev',
        familyName: 'User',
      },
      isAuthenticated: true,
      isLoading: false,
      error: null,
    });
  },

  signOut: async () => {
    try {
      const token = await AsyncStorage.getItem(STORAGE_ACCESS_TOKEN_KEY);

      if (token) {
        try {
          await apiService.post('/api/auth/logout', null, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
        } catch (error) {
        }
      }

      await AsyncStorage.multiRemove([STORAGE_USER_KEY, STORAGE_ACCESS_TOKEN_KEY]);
      set({
        user: null,
        isAuthenticated: false,
      });
    } catch (error) {
      set({ error: 'Failed to sign out' });
    }
  },

  initialize: async () => {
    try {
      const [savedUser, accessToken] = await AsyncStorage.multiGet([
        STORAGE_USER_KEY,
        STORAGE_ACCESS_TOKEN_KEY,
      ]);

      const parsedUser = savedUser[1] ? (JSON.parse(savedUser[1]) as User) : null;

      if (parsedUser && accessToken[1]) {
        try {
          const me = await apiService.get<MeResponse>('/api/auth/me', {
            headers: {
              Authorization: `Bearer ${accessToken[1]}`,
            },
          });

          await AsyncStorage.setItem(STORAGE_USER_KEY, JSON.stringify(me.user));
          set({
            user: me.user,
            isAuthenticated: true,
            isLoading: false,
          });

          return;
        } catch (error) {
          await AsyncStorage.multiRemove([STORAGE_USER_KEY, STORAGE_ACCESS_TOKEN_KEY]);
        }
      }

      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
    }
  },

  setError: (error: string | null) => {
    set({ error });
  },
}));
