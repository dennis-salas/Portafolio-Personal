import React, {useState} from 'react'
import LenguageToggleMenu from './LenguageToggleMenu';
import ThemeToggle from './ThemeToggle';

type MenuItem = {
  label: string;
  href: string;
};

type MobileMenuProps = {
  items:  MenuItem[];
};

export const MobileMenu = ({ items }: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <>
      <button
        className="fixed top-2 right-5"
        onClick={() => setIsOpen(!isOpen)}
      >
        {!isOpen && '☰'}
      </button>
      {
        isOpen && (
          <div 
            className={`fixed top-0 right-0 h-full w-64 bg-mint-light dark:bg-mint-dark transform transition-transform duration-300 ease-in-out z-50 shadow-xl border-l border-gray-300 dark:border-gray-700 p-6 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div className="flex justify-end">
              <button
                className="hover:bg-mint-hover dark:hover:bg-gray-600 py-1 px-4 rounded"
                onClick={() => setIsOpen(false)}
              >
                {isOpen && '✖'} 
              </button>
            </div>
            <div className="flex justify-center gap-4 px-4 py-2 border-b border-gray-600">
              <ThemeToggle />
              <LenguageToggleMenu />
            </div>
            <nav className="flex flex-col items-center gap-2 px-4 pt-4">
              {items.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="py-2 px-2 hover:bg-mint-hover dark:hover:bg-gray-600 rounded w-full text-center"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )
      }
    </>
  )
}
