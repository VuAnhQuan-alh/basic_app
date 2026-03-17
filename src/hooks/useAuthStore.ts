import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, AuthState } from '../types/auth';
import * as AppleAuthentication from 'expo-apple-authentication';

interface AuthStoreState extends AuthState {
  signInWithApple: () => Promise<void>;
  signOut: () => Promise<void>;
  initialize: () => Promise<void>;
  setError: (error: string | null) => void;
}

export const useAuthStore = create<AuthStoreState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  signInWithApple: async () => {
    set({ isLoading: true, error: null });
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      const user: User = {
        id: credential.user || `apple_${Date.now()}`,
        email: credential.email || '',
        name: credential.fullName?.givenName || 'User',
        givenName: credential.fullName?.givenName ?? undefined,
        familyName: credential.fullName?.familyName ?? undefined,
        identityToken: credential.identityToken || undefined,
      };

      await AsyncStorage.setItem('user', JSON.stringify(user));
      set({
        user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error: any) {
      if (error.code === 'ERR_CANCELED') {
        set({ isLoading: false });
      } else {
        set({
          error: error.message || 'Failed to sign in with Apple',
          isLoading: false,
        });
      }
    }
  },

  signOut: async () => {
    try {
      await AsyncStorage.removeItem('user');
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
      const savedUser = await AsyncStorage.getItem('user');
      if (savedUser) {
        const user: User = JSON.parse(savedUser);
        set({
          user,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      set({ isLoading: false });
    }
  },

  setError: (error: string | null) => {
    set({ error });
  },
}));
