import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, User } from 'lucide-react';

interface NavbarProps {
  onOpenJoin: () => void;
  onOpenDiscover: () => void;
  onOpenLogin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenJoin, onOpenDiscover, onOpenLogin }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Concept', href: '#concept' },
    { name: 'Expertises', href: '#expertises' },
    { name: 'Qualification', href: '#qualification' },
    { name: 'Fonctionnement', href: '#fonctionnement' },
    { name: 'Sécurité', href: '#securite' },
  ];

  return (
    <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div
        className={`pointer-events-auto w-full transition-all duration-700 ease-in-out backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/40 ${
          mobileMenuOpen ? 'rounded-3xl bg-[#15181D]/95 max-w-5xl' : 'rounded-full'
        } ${
          scrolled
            ? 'bg-[#15181D]/90 border-white/20 shadow-xl py-2 px-5 max-w-5xl md:max-w-[320px]'
            : 'bg-[#15181D]/80 py-3 px-6 max-w-5xl'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group shrink-0">
            <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-white">
              UNIT<span className="text-[#A8E635]">GROWTH</span>
            </span>
          </a>

          {/* Desktop Navigation Links - Centered (Collapses on scroll) */}
          <nav
            className={`hidden md:flex items-center justify-center transition-all duration-700 ease-in-out overflow-hidden ${
              scrolled
                ? 'max-w-0 opacity-0 pointer-events-none scale-95 mx-0'
                : 'max-w-[600px] opacity-100 pointer-events-auto scale-100 mx-2 gap-1'
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-1.5 text-sm font-medium text-[#98A2B3] hover:text-white hover:bg-white/10 rounded-full transition-all duration-300 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            {/* Connexion Button */}
            <button
              onClick={onOpenLogin}
              className="w-9 h-9 sm:w-10 sm:h-10 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-all duration-300 flex items-center justify-center cursor-pointer shrink-0"
              title="Connexion"
              aria-label="Connexion"
            >
              <User className="w-4 h-4 text-white" />
            </button>

            {/* CTA Button */}
            <button
              onClick={onOpenJoin}
              className={`text-sm font-bold bg-[#A8E635] hover:bg-[#98d42c] text-[#101214] rounded-full transition-all duration-700 ease-in-out shadow-sm hover:shadow-md flex items-center justify-center cursor-pointer whitespace-nowrap ${
                scrolled ? 'w-9 h-9 sm:w-10 sm:h-10 p-0 rounded-full' : 'px-4 py-2 gap-1.5'
              }`}
              title="Découvrir Unitgrowth"
            >
              <span
                className={`transition-all duration-700 ease-in-out overflow-hidden ${
                  scrolled ? 'max-w-0 opacity-0' : 'max-w-[200px] opacity-100'
                }`}
              >
                Découvrir Unitgrowth
              </span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenLogin}
              className="p-2 text-xs font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full flex items-center justify-center"
              title="Connexion"
            >
              <User className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenJoin}
              className="px-3 py-1.5 text-xs font-bold bg-[#A8E635] text-[#101214] rounded-full"
            >
              Découvrir
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-white hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer inside floating container */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 mt-3 border-t border-white/10 space-y-3">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 rounded-xl transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="w-full py-2.5 text-sm font-bold bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl text-center flex items-center justify-center gap-1.5"
              >
                <User className="w-4 h-4" />
                <span>Connexion</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenJoin();
                }}
                className="w-full py-2.5 text-sm font-bold bg-[#A8E635] text-[#101214] rounded-xl text-center flex items-center justify-center gap-1.5"
              >
                <span>Découvrir Unitgrowth</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
