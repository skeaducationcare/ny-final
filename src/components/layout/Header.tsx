import React from 'react';
import { Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Navigation from './Navigation';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full bg-official-teal text-white sticky top-0 z-[100] border-b border-white/5 transition-colors duration-300"
    >
      {/* Top Bar (Desktop Only) */}
      <div className="hidden lg:block border-b border-white/5 opacity-80 text-[11px] font-bold uppercase tracking-wider">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-end gap-6">
          <button className="hover:opacity-100 transition-opacity">English</button>
          <div className="w-px h-2 bg-white/20"></div>
          <button className="flex items-center gap-2 hover:opacity-100 transition-opacity">
            Min Side
          </button>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4 flex items-center justify-between">
        <div className="flex flex-col gap-1">
          {/* Logo */}
          <a 
            href="https://nyidanmark.dk" 
            className="flex items-center text-2xl md:text-3xl font-bold tracking-tight"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>ny i </span>
            <span className="text-official-red ml-1.5">danmark</span>
          </a>
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-2 md:gap-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors flex items-center gap-2" aria-label="Search">
            <Search size={22} strokeWidth={2.5} className="md:w-7 md:h-7" />
          </button>
          <button 
            className="p-2 lg:hidden flex flex-col gap-1.5 items-end group" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            {/* Custom Red 3-bar menu icon to match screenshot exactly */}
            <div className="w-7 h-0.5 bg-official-red"></div>
            <div className="w-7 h-0.5 bg-official-red"></div>
            <div className="w-7 h-0.5 bg-official-red"></div>
          </button>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:block border-t border-white/5">
        <Navigation />
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[200] overflow-y-auto"
          >
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0">
              <div className="flex items-center gap-6 text-official-teal font-bold text-lg">
                <button className="hover:opacity-80">English</button>
                <div className="w-px h-5 bg-slate-200"></div>
                <button className="hover:opacity-80">Min Side</button>
              </div>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="text-official-red p-2 hover:bg-slate-50 rounded-full transition-colors"
              >
                <X size={32} strokeWidth={2.5} />
              </button>
            </div>
            <div className="px-6 py-8">
               <Navigation isMobile onNavItemClick={() => setIsMenuOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
