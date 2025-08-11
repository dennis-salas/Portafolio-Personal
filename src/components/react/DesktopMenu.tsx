import React from 'react'
import { useTranslation } from 'react-i18next';
import LenguageToggleMenu from './LenguageToggleMenu';
import ThemeToggle from './ThemeToggle';

type MenuItem = {
  label: string;
  href: string;
};

type DesktopMenuProps = {
  items:  MenuItem[];
};

export const DesktopMenu = ({ items }: DesktopMenuProps) => {
    const { t } = useTranslation();
  return (
  <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md border-b border-gray-200 dark:border-gray-700 px-4 py-2">
    <div className="max-w-6xl mx-auto flex justify-between items-center">
      <ul className="flex space-x-6">
        {items.map((item) => (
          <li key={item.label}>
            <a href={item.href} className="py-2 px-2 hover:bg-mint-hover dark:hover:bg-gray-600 rounded">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="flex space-x-4">
        <LenguageToggleMenu />
        <ThemeToggle />
      </div>
    </div>
  </nav>
  )
}
