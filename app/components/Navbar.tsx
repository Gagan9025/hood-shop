import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 py-4 px-6"
      style={{
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-white">
          Royal Furniture
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link 
            to="/" 
            className={`text-white hover:text-gray-300 transition-colors ${
              isActive('/') ? 'font-semibold underline' : ''
            }`}
          >
            Home
          </Link>
          <Link 
            to="/products" 
            className={`text-white hover:text-gray-300 transition-colors ${
              isActive('/products') ? 'font-semibold underline' : ''
            }`}
          >
            Products
          </Link>
          <Link 
            to="/about" 
            className={`text-white hover:text-gray-300 transition-colors ${
              isActive('/about') ? 'font-semibold underline' : ''
            }`}
          >
            Services
          </Link>
          <Link 
            to="/admin" 
            className={`text-white hover:text-gray-300 transition-colors ${
              isActive('/admin') ? 'font-semibold underline' : ''
            }`}
          >
            Admin
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={toggleMenu}
            className="text-white focus:outline-none"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div 
          className="md:hidden mt-4 py-4 px-6"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div className="flex flex-col space-y-4">
            <Link 
              to="/" 
              className={`text-white hover:text-gray-300 transition-colors ${
                isActive('/') ? 'font-semibold underline' : ''
              }`}
              onClick={closeMenu}
            >
              Home
            </Link>
            <Link 
              to="/products" 
              className={`text-white hover:text-gray-300 transition-colors ${
                isActive('/products') ? 'font-semibold underline' : ''
              }`}
              onClick={closeMenu}
            >
              Products
            </Link>
            <Link 
              to="/about" 
              className={`text-white hover:text-gray-300 transition-colors ${
                isActive('/about') ? 'font-semibold underline' : ''
              }`}
              onClick={closeMenu}
            >
              Services
            </Link>
            <Link 
              to="/admin" 
              className={`text-white hover:text-gray-300 transition-colors ${
                isActive('/admin') ? 'font-semibold underline' : ''
              }`}
              onClick={closeMenu}
            >
              Admin
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;