import { create } from 'zustand';

export const usePortfolioStore = create((set) => ({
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
  })
}));
