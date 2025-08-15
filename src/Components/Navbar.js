'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/instagram", label: "Instagram" },
  { href: "/about", label: "About Us" },
  { href: "/testimonials", label: "Testimonials" },
  
  { href: "/oder-enquiry", label: "Order Enquiry" }
];

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`bg-white sticky top-0 z-50 transition-all duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center">
            <div className="w-10 h-10 bg-theme-brown rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">G</span>
            </div>
            <span className="ml-3 text-xl font-bold text-theme-brown">GiftShop</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative text-gray-600 hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  pathname === link.href ? 'text-gray-800 font-semibold' : ''
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 -bottom-1 w-full h-0.5 bg-theme-brown transition-transform duration-300 origin-left
                    ${pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}
                  `}
                  style={{
                    transitionProperty: "transform",
                  }}
                ></span>
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-theme-brown text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-theme-brown-dark transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-gray-800 p-2"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-1' : ''
                }`}></span>
                <span className={`block w-5 h-0.5 bg-current transition-all duration-300 mt-1 ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}></span>
                <span className={`block w-5 h-0.5 bg-current transition-all duration-300 mt-1 ${
                  isMenuOpen ? '-rotate-45 -translate-y-1' : ''
                }`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-2 pt-2 pb-3 space-y-1 border-t border-gray-200">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`group relative block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                  pathname === link.href 
                    ? 'text-gray-800 bg-gray-100' 
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 -bottom-1 w-full h-0.5 bg-theme-brown transition-transform duration-300 origin-left
                    ${pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}
                  `}
                  style={{
                    transitionProperty: "transform",
                  }}
                ></span>
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="bg-theme-brown text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-theme-brown-dark transition-all duration-200 shadow-md hover:shadow-lg block text-center"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
