import { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';

export default function ThemeToggle() {
 
const {theme, toggleTheme} = useContext(ThemeContext)
  return (
    <button
      onClick={toggleTheme}
      className="w-12 h-10 flex items-center justify-center rounded-md hover:bg-mint-hover dark:hover:bg-gray-600 transition shadow-md"
    >
      {theme === 'light' ? '☀️' : '🌙'}
    </button>
  );
}