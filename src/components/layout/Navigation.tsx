import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { MAIN_MENU } from '../../constants';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  isMobile?: boolean;
  onNavItemClick?: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ isMobile, onNavItemClick }) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const renderTitle = (title: string, isMobileMode: boolean) => {
    // Logic to highlight the 'action' or 'status' part of the title in red
    const highlightWords = ['ansøge', 'venter svar', 'fået svar', 'forlænge', 'ændrer sig'];
    let highlightedTitle: React.ReactNode = title;
    
    for (const word of highlightWords) {
      if (title.toLowerCase().includes(word.toLowerCase())) {
        const regex = new RegExp(`(${word})`, 'gi');
        const parts = title.split(regex);
        highlightedTitle = parts.map((part, i) => 
          part.toLowerCase() === word.toLowerCase() 
            ? <span key={i} className="text-official-red font-bold">{part}</span> 
            : part
        );
        break; // Only highlight the first matching phrase to avoid complex nested splits
      }
    }

    return (
      <span className={isMobileMode ? 'text-official-teal text-xl font-medium' : 'text-white'}>
        {highlightedTitle}
      </span>
    );
  };

  if (isMobile) {
    return (
      <ul className="flex flex-col gap-6">
        {MAIN_MENU.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              onClick={onNavItemClick}
              className="block py-4"
            >
              {renderTitle(item.title, true)}
            </NavLink>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <ul className="flex items-center gap-1">
        {MAIN_MENU.map((item) => (
          <li 
            key={item.path} 
            className="relative group"
            onMouseEnter={() => setActiveDropdown(item.title)}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <NavLink
              to={item.path}
              className={({ isActive }) => 
                `flex items-center gap-2 px-6 py-5 text-sm font-bold transition-all border-b-4 ${
                  isActive 
                    ? 'border-official-red text-white font-extrabold' 
                    : 'border-transparent text-white/90 hover:text-white'
                }`
              }
            >
              {item.title}
              {item.children && <ChevronDown size={14} className={`transition-transform duration-200 ${activeDropdown === item.title ? 'rotate-180' : ''}`} />}
            </NavLink>

            <AnimatePresence>
              {activeDropdown === item.title && item.children && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute left-0 top-full w-64 bg-white shadow-2xl border border-slate-100 z-50 rounded-b-lg overflow-hidden py-2"
                >
                  {item.children.map((child) => (
                    <NavLink
                      key={child.path}
                      to={child.path}
                      className="block px-6 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-official-teal transition-colors font-medium border-l-4 border-transparent hover:border-official-teal"
                    >
                      {child.title}
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
