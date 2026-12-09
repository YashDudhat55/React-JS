import { useState } from 'react';
import { Link, useLocation } from 'react-router';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Add Page', href: '/add' },
    { name: 'View Page', href: '/view' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FFF8F0] shadow-lg shadow-orange-100/50 border-b-2 border-orange-100">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

        {/* Logo with Professional Fork & Knife Icon */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-2xl font-extrabold text-[#FF6B35] transition-transform duration-300 hover:scale-105"
        >
          {/* Fork & Knife SVG (Restaurant Style) */}
          <svg
            className="h-8 w-8 text-[#FF6B35] transition-transform duration-300 group-hover:-rotate-12"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
          </svg>
          <span className="bg-gradient-to-r from-[#FF6B35] to-[#E63946] bg-clip-text text-transparent">
            FoodieHub
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center md:gap-2">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.name}
                to={link.href}
                className={`group relative flex items-center rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${isActive
                    ? 'bg-[#FF6B35] text-white shadow-md shadow-orange-300'
                    : 'text-[#2D1B0E] hover:bg-orange-100 hover:text-[#FF6B35] hover:-translate-y-0.5'
                  }`}
              >
                {link.name}
                {!isActive && (
                  <span className="absolute bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[#FF6B35] transition-all duration-300 group-hover:w-3/4" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA Button (Desktop) */}
        <Link
          to="/add"
          className="hidden md:inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#E63946] px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-300/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-400/60 hover:scale-105 active:scale-95"
        >
          Add Recipe
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="rounded-lg p-2 text-[#2D1B0E] transition-all duration-300 hover:bg-orange-100 hover:text-[#FF6B35] active:scale-90 md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <nav className="flex flex-col gap-2 border-t-2 border-orange-100 bg-[#FFF8F0] px-4 py-4">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.name}
                to={link.href}
                className={`flex items-center rounded-xl px-4 py-3 font-semibold transition-all duration-300 ${isActive
                    ? 'bg-[#FF6B35] text-white shadow-md'
                    : 'text-[#2D1B0E] hover:bg-orange-100 hover:pl-6 hover:text-[#FF6B35]'
                  }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            to="/add"
            onClick={() => setIsMenuOpen(false)}
            className="mt-2 flex items-center justify-center rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#E63946] px-5 py-3 font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Add Recipe
          </Link>
        </nav>
      </div>
    </header>
  );
}