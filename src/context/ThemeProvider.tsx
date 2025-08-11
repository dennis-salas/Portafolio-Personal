import React, { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ThemeContext } from './ThemeContext'
import type { Theme, ThemeContextType } from '../types/theme'

interface ThemeProviderProps {
  children: ReactNode
}

export const ThemeProvider: React.FC<ThemeProviderProps>= ({children}) => {

    const [theme, setTheme] = useState<Theme>(() => {
      try {
        const savedTheme = localStorage.getItem('theme');
          if (savedTheme === 'light' || savedTheme === 'dark') {
            return savedTheme; // Devuelve un Theme válido
          }
         return 'light';
      } catch (error) {
        console.error("Error al acceder a localStorage:", error);
        return 'light';
      }
    })

    useEffect(() => {
      document.documentElement.classList.toggle('dark', theme === 'dark');
    }, [theme]);

    const toggleTheme = useCallback(() => {
      setTheme(prevTheme => {
        const newTheme: Theme = prevTheme === 'light' ? 'dark' : 'light'
        try {
          localStorage.setItem('theme', newTheme);
        } catch (error) {
          console.error("Error al guardar en localStorage:", error);
        }
        return newTheme;
      })
    },[])

    const contextValue = useMemo<ThemeContextType>(() => ({
      theme,
      toggleTheme,
    }), [theme, toggleTheme]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  )
}


