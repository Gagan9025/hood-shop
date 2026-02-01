 import React from 'react';
import { ShoppingCart, Menu, X, User } from 'lucide-react';
import { useShopContext } from '../context/ShopContext';
import { Link } from 'react-router';

const Header: React.FC = () => {
  const { products, cart } = useShopContext();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  // Since ShopContext doesn't have admin view, we'll implement a simple toggle
  const [isAdminView, setIsAdminView] = React.useState(false);

  const toggleAdminView = () => {
    setIsAdminView(!isAdminView);
  };

  return (
    <header 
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
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-white hover:text-gray-300 transition-colors">Home</Link>
          <Link to="/products" className="text-white hover:text-gray-300 transition-colors">Products</Link>
          <Link to="/about" className="text-white hover:text-gray-300 transition-colors">About</Link>
          <Link to="/contact" className="text-white hover:text-gray-300 transition-colors">Contact</Link>
        </nav>

        {/* Right side icons */}
        <div className="flex items-center space-x-6">
          <button 
            onClick={toggleAdminView}
            className="text-white hover:text-gray-300 transition-colors"
          >
            {isAdminView ? 'User View' : 'Admin View'}
          </button>
          
          <Link to="/cart" className="relative text-white hover:text-gray-300 transition-colors">
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span 
                className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
              >
                {cart.reduce((total, item) => total + item.quantity, 0)}
              </span>
            )}
          </Link>
          
          <button className="text-white hover:text-gray-300 transition-colors">
            <User size={24} />
          </button>

          {/* Mobile menu button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div 
          className="md:hidden mt-4 py-4 px-6"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <nav className="flex flex-col space-y-4">
            <Link 
              to="/" 
              className="text-white hover:text-gray-300 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/products" 
              className="text-white hover:text-gray-300 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Products
            </Link>
            <Link 
              to="/about" 
              className="text-white hover:text-gray-300 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="text-white hover:text-gray-300 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;