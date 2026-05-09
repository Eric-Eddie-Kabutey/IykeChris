'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteData } from '@/constants/data';
import Button from './Button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`w-full z-50 transition-all duration-300 py-8 bg-transparent`}
    >
      <div className="max-w-[95vw] mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <img src={siteData.company.logo} alt="Logo" className="h-10 w-auto brightness-0 invert" />
        </Link>


        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-2">
          {siteData.navigation.map((item) => (
            <Link 
              key={item.name} 
              href={item.href}
              className={`text-sm font-medium px-4 py-2 rounded-lg transition-all duration-300 ${
                pathname === item.href ? 'bg-white text-primary-blue shadow-lg' : 'text-white hover:text-primary-blue'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>


        {/* Header Button */}
        <div className="hidden lg:block">
          <Button href="/contact" variant="primary" className="text-sm px-5 py-2">
            Get a Quote
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-4xl focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className={isScrolled ? 'text-navy' : 'text-white'}>
            {isMobileMenuOpen ? '✕' : '☰'}
          </span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`lg:hidden fixed inset-0 z-[100] p-1 pointer-events-none transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className={`w-full h-full bg-navy/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 p-8 flex flex-col pointer-events-auto transition-transform duration-500 ${isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
          <div className="flex justify-between items-center mb-12">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
              <img src={siteData.company.logo} alt="Logo" className="h-8 w-auto brightness-0 invert" />
            </Link>
            <button 
              className="text-4xl text-white focus:outline-none"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              ✕
            </button>
          </div>
          
          <nav className="flex flex-col space-y-8">
            {siteData.navigation.map((item) => (
              <Link 
                key={item.name} 
                href={item.href}
                className={`text-2xl font-bold transition-colors ${
                  pathname === item.href ? 'text-primary-blue' : 'text-white'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="mt-auto">
            <Button href="/contact" variant="primary" className="w-full py-4 text-lg" onClick={() => setIsMobileMenuOpen(false)}>
              Get a Quote
            </Button>
            <p className="text-center text-gray-500 text-sm mt-8">
              &copy; {new Date().getFullYear()} {siteData.company.name}
            </p>
          </div>
        </div>
      </div>

    </header>
  );
};

export default Header;
