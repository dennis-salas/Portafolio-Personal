import { createContext } from 'react';
import type { LanguageContextType, Language } from '../types/language';



export const LanguageContext = createContext<LanguageContextType>({
    language: 'es',
    changeLanguage: (langCode: Language) => {console.log('Inicializando language context')}
})