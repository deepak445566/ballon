// components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { FaPhone, FaChevronDown, FaBars, FaTimes, FaStar, FaWhatsapp } from 'react-icons/fa';
import { HashLink } from 'react-router-hash-link';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      setIsServicesOpen(false);
    }
  };

  const toggleServices = () => {
    setIsServicesOpen(!isServicesOpen);
  };

  const closeAllMenus = () => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  };

  const services = [
    { name: "Birthday Decorations", path: "/service/1", emoji: "🎂" },
    { name: "Baby Shower", path: "/service/9", emoji: "👶" },
    { name: "Wedding Decor", path: "/service/7", emoji: "💒" },
    { name: "Anniversary", path: "/service/6", emoji: "💝" },
    { name: "Haldi", path: "/service/16", emoji: "👰‍♀️ " },
 
  ];

  return (
    <>
    

      {/* Main Navbar */}
      <nav className={`bg-white sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'shadow-xl' : 'shadow-md'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo/Brand */}
            <div className="flex-shrink-0">
              <a href="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">BB</span>
                </div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                    Best Balloon
                  </span>
                  <div className="text-xs text-gray-500 -mt-1">Event Decorations</div>
                </div>
              </a>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8 big">
              <a 
                href="/" 
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Home
              </a>
              
              {/* Services Dropdown */}
              <div className="relative">
                <button 
                  onClick={toggleServices}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 text-lg font-semibold flex items-center transition-all duration-300 hover:scale-105"
                >
                  Services
                  <FaChevronDown className={`ml-1 text-xs transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Dropdown Menu */}
                {isServicesOpen && (
                  <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 py-3 z-50 animate-fadeIn">
                    {services.map((service, index) => (
                      <a 
                        key={service.name}
                        href={service.path}
                        className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 group"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <span className="text-lg mr-3 group-hover:scale-110 transition-transform">{service.emoji}</span>
                        <span className="font-medium">{service.name}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <HashLink 
                smooth to="#section1"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Gallery
              </HashLink>
              
              <a 
                href="/contact" 
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Contact
              </a>
            </div>

            {/* Call Now Button - Desktop */}
            <div className="hidden lg:flex items-center space-x-4">
              <a 
                href="https://wa.me/919667277688"
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full font-semibold flex items-center transition-all duration-300 transform hover:scale-105 hover:shadow-lg shadow-md"
              >
                <FaWhatsapp className="mr-2" />
                WhatsApp
              </a>
              <a 
                href="tel:+9196672777687"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-full font-semibold flex items-center transition-all duration-300 transform hover:scale-105 hover:shadow-lg shadow-md"
              >
                <FaPhone className="mr-2" />
                CALL NOW
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-700 hover:text-blue-600 focus:outline-none p-3 rounded-full hover:bg-gray-100 transition-colors duration-300"
              >
                {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-2xl animate-slideDown">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a 
                href="/" 
                className="flex items-center px-4 py-4 text-lg font-semibold text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300"
                onClick={closeAllMenus}
              >
                🏠 Home
              </a>
              
              {/* Mobile Services Dropdown */}
              <div className="px-4 py-2">
                <button 
                  onClick={toggleServices}
                  className="flex items-center justify-between w-full text-lg font-semibold text-gray-700 hover:text-blue-600 py-4"
                >
                  <span>🎯 Services</span>
                  <FaChevronDown className={`ml-1 text-xs transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isServicesOpen && (
                  <div className="mt-2 pl-6 space-y-3 bg-gray-50 rounded-xl p-4 animate-fadeIn">
                    {services.map((service) => (
                      <a 
                        key={service.name}
                        href={service.path}
                        className="flex items-center py-3 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                        onClick={closeAllMenus}
                      >
                        <span className="text-lg mr-3">{service.emoji}</span>
                        <span className="font-medium">{service.name}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a 
                href="/gallery" 
                className="flex items-center px-4 py-4 text-lg font-semibold text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300"
                onClick={closeAllMenus}
              >
                📸 Gallery
              </a>
              <a 
                href="/about" 
                className="flex items-center px-4 py-4 text-lg font-semibold text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300"
                onClick={closeAllMenus}
              >
                ℹ️ About
              </a>
              <a 
                href="/contact" 
                className="flex items-center px-4 py-4 text-lg font-semibold text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300"
                onClick={closeAllMenus}
              >
                📞 Contact
              </a>
              
              {/* Mobile Call Now Buttons */}
              <div className="px-4 py-4 space-y-3 border-t border-gray-200 mt-4">
                <a 
                  href="https://wa.me/919667277348"
                  className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-xl font-semibold flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-md"
                  onClick={closeAllMenus}
                >
                  <FaWhatsapp className="mr-3" />
                  WhatsApp Now
                </a>
                <a 
                  href="tel:+919667277348"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-4 rounded-xl font-semibold flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-md"
                  onClick={closeAllMenus}
                >
                  <FaPhone className="mr-3" />
                  CALL NOW
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default Navbar;