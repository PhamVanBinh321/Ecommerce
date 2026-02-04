import React from 'react';
import { ShoppingCart, User as UserIcon, Search, Menu, Lock } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCartCount } = useCart();
  const { user, isAuthenticated } = useAuth();
  const isCheckout = location.pathname === '/checkout';
  const cartCount = getCartCount();

  const [searchTerm, setSearchTerm] = React.useState('');

  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/listing?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm(''); // Optional: clear after search or keep it
    }
  };

  // Simplified Navbar for Checkout
  if (isCheckout) {
    return (
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <svg className="w-8 h-8 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 22h20L12 2zm0 3.5L18.5 20h-13L12 5.5z" />
              </svg>
              <span className="font-bold text-xl tracking-tight text-gray-900">Sportswear Co.</span>
            </Link>

            <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full border border-gray-100 text-gray-600 text-sm font-medium">
              <Lock size={14} className="text-gray-400" />
              Secure Checkout
            </div>
          </div>
        </div>
      </nav>
    );
  }

  // Standard Navbar
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Mobile Menu */}
          <div className="flex items-center">
            <button className="p-2 -ml-2 mr-2 md:hidden text-gray-600">
              <Menu size={24} />
            </button>
            <Link to="/" className="flex items-center gap-2">
              <svg className="w-8 h-8 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 22h20L12 2zm0 3.5L18.5 20h-13L12 5.5z" />
              </svg>
              <span className="font-bold text-xl tracking-tight text-gray-900">Sportswear Co.</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/listing?gender=Men" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Men</Link>
            <Link to="/listing?gender=Women" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Women</Link>
            <Link to="/listing?gender=Kids" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Kids</Link>
            <Link to="/listing?sale=true" className="text-red-500 hover:text-red-600 font-medium transition-colors">Sale</Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="bg-gray-100 text-gray-700 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 w-64 transition-all"
              />
              <button onClick={handleSearch} className="absolute left-0 top-0 bottom-0 px-3 flex items-center justify-center">
                <Search className="text-gray-400" size={16} />
              </button>
            </div>

            <Link
              to="/cart"
              className="text-gray-600 hover:text-blue-600 transition-colors relative"
            >
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <Link
                to="/profile"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-100 overflow-hidden border border-gray-200">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.fullName} className="w-full h-full object-cover" />
                  ) : (
                    <UserIcon size={18} />
                  )}
                </div>
              </Link>
            ) : (
              <Link
                to="/login"
                className="text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;