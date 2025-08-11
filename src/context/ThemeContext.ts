import { createContext } from 'react';
import type { ThemeContextType } from '../types/theme';

export const ThemeContext = createContext<ThemeContextType>({
    theme: 'light',
    toggleTheme: () => {console.warn('toggleTheme fue llamado sin un ThemeProvider')}
});