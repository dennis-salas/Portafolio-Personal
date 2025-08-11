// LenguageToggleMenu.tsx
import React, { useContext, useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { LanguageContext } from '../../context/LanguageContext';
import type { Language } from '../../types/language';

export const languages = [
  { code: 'es', name: 'Español', icon: '🇪🇸' },
  { code: 'en', name: 'English', icon: '🇺🇸' },
  { code: 'fr', name: 'Français', icon: '🇫🇷' },
] as const;

export default function LenguageToggleMenu() {
  const { language, changeLanguage } = useContext(LanguageContext);
  const [isOpen, setIsOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 });

  const currentLanguage = languages.find((l) => l.code === language);
  const otherLanguages = languages.filter((l) => l.code !== language);

  // Calcula la posición del dropdown debajo del botón
  useEffect(() => {
    if (!isOpen || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    setPos({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width,
    });
  }, [isOpen]);

  // Recalcula al redimensionar/scroll
  useEffect(() => {
    if (!isOpen) return;
    const onScrollResize = () => {
      if (!btnRef.current) return;
      const rect = btnRef.current.getBoundingClientRect();
      setPos({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width,
      });
    };
    window.addEventListener('resize', onScrollResize);
    window.addEventListener('scroll', onScrollResize);
    return () => {
      window.removeEventListener('resize', onScrollResize);
      window.removeEventListener('scroll', onScrollResize);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        !isOpen ||
        (btnRef.current && btnRef.current.contains(target)) ||
        (dropdownRef.current && dropdownRef.current.contains(target))
      ) {
        return;
      }
      setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isOpen]);

  const onChange = (lang: Language) => {
    changeLanguage(lang);
    setIsOpen(false);
  };

  const canUseDOM = typeof document !== 'undefined';

  return (
    <>
      <div className="relative inline-block">
        <button
          ref={btnRef}
          onClick={() => setIsOpen((v) => !v)}
          className="w-12 h-10 flex items-center justify-center rounded-md hover:bg-mint-hover dark:hover:bg-gray-600 transition shadow-md"
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <span>{currentLanguage?.icon || '🌐'}</span>
          <svg
            className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {canUseDOM && isOpen && canUseDOM
        ? createPortal(
            <div
              ref={dropdownRef}
              id="lang-dropdown"
              style={{ position: 'absolute', top: pos.top, left: pos.left, minWidth: 48, zIndex: 9999 }}
              className="transition"
            >
              <ul className="flex flex-col bg-mint-light md:bg-white dark:bg-mint-dark rounded-md shadow-md overflow-hidden">
                {otherLanguages.map((lang) => (
                  <li
                    key={lang.code}
                    onClick={() => onChange(lang.code)}
                    className="w-12 rounded-md px-3 py-2 hover:bg-mint-hover dark:hover:bg-gray-600 cursor-pointer text-center"
                  >
                    <span className="text-xl">{lang.icon}</span>
                  </li>
                ))}
              </ul>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
