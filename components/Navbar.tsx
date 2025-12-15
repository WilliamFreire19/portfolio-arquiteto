import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Projetos', path: '/projects' },
  { label: 'Sobre', path: '/about' },
  { label: 'Serviços', path: '/services' },
  { label: 'Contato', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b border-white/10 ${
        isScrolled 
          ? 'bg-white/90 dark:bg-background-dark/90 backdrop-blur-md shadow-sm border-border-light dark:border-border-dark py-3' 
          : 'bg-white/80 dark:bg-background-dark/80 backdrop-blur-sm py-4 border-transparent'
      }`}
    >
      <div className="mx-auto flex items-center justify-between px-6 lg:px-20 max-w-[1440px]">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="size-9 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-3xl">architecture</span>
          </div>
          <h2 className="text-text-main dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">
            ARQUITETA ELAINE
          </h2>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
          <nav className="flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium leading-normal transition-colors hover:text-primary ${
                    isActive 
                      ? 'text-primary font-bold' 
                      : 'text-text-main dark:text-gray-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <NavLink 
            to="/contact"
            className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 hover:-translate-y-0.5"
          >
            <span className="truncate">Agendar Consulta</span>
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-text-main dark:text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="material-symbols-outlined text-3xl">
            {isMobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-background-dark border-b border-border-light dark:border-border-dark shadow-xl animate-fade-in-up">
          <nav className="flex flex-col p-6 gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-lg font-medium py-2 border-b border-gray-100 dark:border-gray-800 ${
                    isActive ? 'text-primary' : 'text-text-main dark:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink 
              to="/contact"
              className="mt-4 flex w-full items-center justify-center rounded-lg h-12 bg-primary text-white font-bold shadow-lg"
            >
              Agendar Consulta
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
};