export type Language = 'es' | 'en' | 'fr'

export interface LanguageContextType {
  language: Language;
  changeLanguage: (langCode:Language) => void;
}