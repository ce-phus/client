import React, { useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { 
  FaInstagram, 
  FaFacebookF, 
  FaWhatsapp 
} from 'react-icons/fa';
import { logo } from '../assets';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white shadow-md border-b border-gray-200 fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* CENTERED PART: Logo + Navigation */}
          <div className="flex-1 flex justify-center md:justify-start">
            <div className="flex items-center space-x-10">
              {/* Logo */}
              <a href="/" className="flex-shrink-0">
                <img
                  className="w-16 sm:w-20 h-auto"
                  src={logo}
                  alt="Pottery Studio Logo"
                />
              </a>

              {/* Desktop Navigation Links */}
              <div className="hidden md:flex items-center space-x-8">
                <a
                  href="/pottery-process"
                  className="text-gray-700 hover:text-gray-900 font-medium transition duration-150"
                >
                  Pottery Process
                </a>
                <a
                  href="/booking"
                  className="text-gray-700 hover:text-gray-900 font-medium transition duration-150"
                >
                  Booking
                </a>
                <a
                  href="/booking-policy"
                  className="text-gray-700 hover:text-gray-900 font-medium transition duration-150"
                >
                  Booking Policy
                </a>
                <a
                  href="/qa"
                  className="text-gray-700 hover:text-gray-900 font-medium transition duration-150"
                >
                  Q/A
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Social Icons + Mobile Menu Button */}
          <div className="flex items-center space-x-5">
            {/* Social Icons - visible on all sizes */}
            <div className="hidden sm:flex items-center space-x-5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-rose-600 transition-colors"
              >
                <FaInstagram size={22} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                <FaFacebookF size={22} />
              </a>
              <a
                href="https://wa.me/2547xxxxxxxx"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-green-600 transition-colors"
              >
                <FaWhatsapp size={22} />
              </a>
            </div>

            {/* Mobile Hamburger */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-700 hover:text-gray-900 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <HiX className="h-7 w-7" />
                ) : (
                  <HiMenu className="h-7 w-7" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a
              href="/pottery-process"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Pottery Process
            </a>
            <a
              href="/booking"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Booking
            </a>
            <a
              href="/booking-policy"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Booking Policy
            </a>
            <a
              href="/qa"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Q/A
            </a>

            {/* Mobile social icons */}
            <div className="flex items-center space-x-6 px-3 py-3 border-t border-gray-100 sm:hidden">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-rose-600"
              >
                <FaInstagram size={26} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600"
              >
                <FaFacebookF size={26} />
              </a>
              <a
                href="https://wa.me/2547xxxxxxxx"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-green-600"
              >
                <FaWhatsapp size={26} />
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;