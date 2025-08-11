import React, { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next';
import { LanguageContext } from './LanguageContext';
import type { Language, LanguageContextType } from '../types/language';

interface LanguageProviderProps {
    children: ReactNode
}

export const LanguageProvider: React.FC<LanguageProviderProps>= ({children}) => {
    const { i18n } = useTranslation();
    const [language, setLanguage] = useState<Language>(() => {
        try {
            const savedLang = localStorage.getItem('lang')
            const supportedLanguages: Language[] = ['es', 'en', 'fr'];
            if (supportedLanguages.includes(savedLang as Language)) {
                const validLang = savedLang as Language;
                i18n.changeLanguage(validLang)
                return validLang
            }
            i18n.changeLanguage('es')
            return 'es'
        } catch (error) {
            console.error('Error al acceder a localStorage:', error)
            return 'es'
        }
    })

    const changeLanguage = useCallback((lng: Language) => {
        i18n.changeLanguage(lng);
        localStorage.setItem('lang', lng);
        setLanguage(lng)
    },[i18n, setLanguage])

    const contextValue = useMemo<LanguageContextType>(() => ({
        language,
        changeLanguage
    }),[language, changeLanguage])
  
    return (
    <LanguageContext.Provider value={contextValue}>
        {children}
    </LanguageContext.Provider>
  ) 
}
