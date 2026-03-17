import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ThemeStore {
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (isDark: boolean) => void;
  initialize: () => Promise<void>;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  isDark: false,
  toggleTheme: async () => {
    set((state) => {
      const newValue = !state.isDark;
      AsyncStorage.setItem('theme_isDark', JSON.stringify(newValue));
      return { isDark: newValue };
    });
  },
  setTheme: async (isDark: boolean) => {
    set({ isDark });
    await AsyncStorage.setItem('theme_isDark', JSON.stringify(isDark));
  },
  initialize: async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('theme_isDark');
      if (savedTheme !== null) {
        set({ isDark: JSON.parse(savedTheme) });
      }
    } catch (error) {
      console.error('Failed to load theme:', error);
    }
  },
}));
