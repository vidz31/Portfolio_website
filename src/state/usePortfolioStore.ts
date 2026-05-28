import { create } from 'zustand';

export type AccentColor = 'blue' | 'purple' | 'emerald';
export type ThemeMode = 'dark' | 'light';

interface PortfolioState {
  isCommandPaletteOpen: boolean;
  toggleCommandPalette: () => void;
  setCommandPaletteOpen: (isOpen: boolean) => void;
  
  isChatbotOpen: boolean;
  toggleChatbot: () => void;
  setChatbotOpen: (isOpen: boolean) => void;
  
  accentColor: AccentColor;
  setAccentColor: (color: AccentColor) => void;
  
  themeMode: ThemeMode;
  toggleThemeMode: () => void;
  setThemeMode: (mode: ThemeMode) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  isCommandPaletteOpen: false,
  toggleCommandPalette: () => set((state) => ({ isCommandPaletteOpen: !state.isCommandPaletteOpen })),
  setCommandPaletteOpen: (isOpen) => set({ isCommandPaletteOpen: isOpen }),
  
  isChatbotOpen: false,
  toggleChatbot: () => set((state) => ({ isChatbotOpen: !state.isChatbotOpen })),
  setChatbotOpen: (isOpen) => set({ isChatbotOpen: isOpen }),
  
  accentColor: 'blue',
  setAccentColor: (color) => set({ accentColor: color }),
  
  themeMode: 'dark',
  toggleThemeMode: () => set((state) => {
    const nextMode = state.themeMode === 'dark' ? 'light' : 'dark';
    if (nextMode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return { themeMode: nextMode };
  }),
  setThemeMode: (mode) => set(() => {
    if (mode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return { themeMode: mode };
  }),
}));
