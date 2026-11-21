import React, { useState, memo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaFileAlt } from 'react-icons/fa';
import Logo from './Logo';
import DesktopMenu from './DesktopMenu';
import MobileMenu from './MobileMenu';
import ThemeToggle from './ThemeToggle';
import { useScroll } from '../../../hooks/useScroll';
import { scrollToElement } from '../../../utils/helpers';
import './Navbar.css';

export const Navbar = memo(() => {
  const { isScrolled, activeSection } = useScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  const handleNavigate = (sectionId) => {
    setMenuOpen(false);
    if (!isHomePage) {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      scrollToElement(sectionId);
    }
  };

  return (
    <>
      <header
        className={`navbar-root flex items-center px-3 sm:px-6 ${
          isScrolled ? 'navbar-scrolled-floating' : 'navbar-transparent'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto w-full flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled
              ? 'px-4 sm:px-6 py-2.5 rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-slate-800/90 shadow-2xl shadow-black/40'
              : 'px-2 sm:px-4 py-2'
          }`}
        >
          {/* Logo */}
          <Logo />

          {/* Desktop Floating Pill Navigation */}
          <DesktopMenu
            activeSection={activeSection}
            isHomePage={isHomePage}
            onNavigate={handleNavigate}
          />

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/resume"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-slate-900/90 border border-slate-700/80 text-slate-200 hover:text-white hover:bg-slate-800 hover:border-slate-500 transition-colors duration-200"
            >
              <FaFileAlt className="text-[11px] text-slate-400" />
              <span>Resume</span>
            </Link>

            <ThemeToggle />

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-full glass-card border border-slate-700/80 text-slate-200 hover:text-white hover:border-slate-500 transition-colors duration-200 cursor-pointer shadow-lg group"
              aria-label="Open Navigation Menu"
            >
              <div className="flex flex-col justify-center items-center w-4 h-3.5 gap-1">
                <span className="w-4 h-0.5 bg-slate-300 rounded-full transition-all duration-300 group-hover:w-5 group-hover:bg-white" />
                <span className="w-3 h-0.5 bg-slate-400 rounded-full transition-all duration-300 group-hover:w-5 group-hover:bg-white" />
                <span className="w-4 h-0.5 bg-slate-300 rounded-full transition-all duration-300 group-hover:w-5 group-hover:bg-white" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-200">
                Menu
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />
    </>
  );
});

export default Navbar;
