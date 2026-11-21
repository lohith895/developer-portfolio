import React from 'react';
import navLinks from './navLinks';

export const DesktopMenu = ({ activeSection, isHomePage, onNavigate }) => {
  return (
    <nav
      aria-label="Primary Navigation"
      className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-slate-900/75 backdrop-blur-xl border border-slate-800/90 shadow-lg shadow-black/20"
    >
      {navLinks.map((link) => {
        const isActive = isHomePage && activeSection === link.section;
        return (
          <button
            key={link.id}
            onClick={() => onNavigate(link.section)}
            aria-current={isActive ? 'page' : undefined}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors duration-200 cursor-pointer flex items-center justify-center ${
              isActive
                ? 'bg-slate-800 text-slate-50 border border-slate-700/90 shadow-sm'
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40 border border-transparent'
            }`}
          >
            {link.name}
          </button>
        );
      })}
    </nav>
  );
};

export default DesktopMenu;
