import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, Shield, LogOut, Package, User, X, ArrowRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { MobileMenu } from './MobileMenu';

export const Navbar: React.FC = () => {
  const { user, logout, cart, wishlist, searchQuery, setSearchQuery, products } = useShop();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const navigate = useNavigate();

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Live Matching Search Suggestions
  const matchingProducts = searchQuery.trim().length > 0
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchFocused(false);
      setShowMobileSearch(false);
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleSelectProduct = (productId: string) => {
    setIsSearchFocused(false);
    setShowMobileSearch(false);
    navigate(`/product/${productId}`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20 gap-1.5 sm:gap-4">
            
            {/* Left: Mobile Hamburger & Desktop Brand Logo */}
            <div className="flex items-center gap-1.5 sm:gap-4 lg:gap-8">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-1 sm:p-2 text-gray-700 hover:text-black transition-colors focus:outline-none"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              <Link
                to="/"
                className="font-serif text-xl sm:text-2xl md:text-3xl font-bold tracking-wider sm:tracking-widest text-gray-900 transition-opacity hover:opacity-90"
              >
                VELORA
              </Link>

              {/* Desktop Navigation Links */}
              <nav className="hidden lg:flex items-center gap-6 text-xs xl:text-sm font-medium tracking-wide text-gray-700">
                <Link to="/products?gender=Women" className="hover:text-black transition-colors py-2">
                  Women
                </Link>
                <Link to="/products?gender=Men" className="hover:text-black transition-colors py-2">
                  Men
                </Link>
                <Link to="/products?gender=Kids" className="hover:text-black transition-colors py-2">
                  Kids
                </Link>
                <Link to="/products?category=Accessories" className="hover:text-black transition-colors py-2">
                  Accessories
                </Link>
                <Link to="/contact" className="hover:text-black transition-colors py-2">
                  Contact Us
                </Link>
              </nav>
            </div>

            {/* Middle: Desktop Search Bar + Auto-complete Dropdown */}
            <div className="flex-1 max-w-xs md:max-w-md hidden sm:block mx-2 relative">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search products, brands..."
                  value={searchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-100/90 border border-gray-200 rounded-sm py-2 pl-9 pr-8 text-xs md:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:bg-white transition-all"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 p-0.5"
                    aria-label="Clear Search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </form>

              {/* Real-time Search Suggestions Dropdown */}
              {isSearchFocused && searchQuery.trim().length > 0 && (
                <div
                  className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-sm shadow-xl z-50 overflow-hidden text-left"
                  onMouseDown={(e) => e.preventDefault()} // Prevents blur before click
                >
                  {matchingProducts.length > 0 ? (
                    <div className="divide-y divide-gray-100">
                      <div className="p-2 bg-gray-50 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Matching Products ({matchingProducts.length})
                      </div>
                      {matchingProducts.map((prod) => (
                        <div
                          key={prod.id}
                          onClick={() => handleSelectProduct(prod.id)}
                          className="p-2.5 flex items-center gap-3 hover:bg-gray-50 cursor-pointer transition-colors"
                        >
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-9 h-11 object-cover rounded-xs border border-gray-200 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-gray-900 truncate">{prod.name}</p>
                            <p className="text-[10px] text-gray-500">{prod.brand} | {prod.category}</p>
                          </div>
                          <span className="text-xs font-bold text-gray-900 shrink-0">₹{prod.price.toLocaleString()}</span>
                        </div>
                      ))}

                      <button
                        onClick={handleSearchSubmit}
                        className="w-full p-2.5 text-center text-xs font-bold text-blue-600 bg-blue-50/50 hover:bg-blue-50 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                      >
                        View all results for &quot;{searchQuery}&quot; <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 text-center text-xs text-gray-500">
                      No products found matching &quot;<strong className="text-gray-800">{searchQuery}</strong>&quot;
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right: Action Icons */}
            <div className="flex items-center gap-1 sm:gap-3 md:gap-5">
              {/* Mobile Search Toggle */}
              <button
                onClick={() => setShowMobileSearch(!showMobileSearch)}
                className="sm:hidden p-1.5 text-gray-700 hover:text-black transition-colors"
                aria-label="Toggle Mobile Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-1.5 sm:p-2 text-gray-700 hover:text-black transition-colors"
                title="Wishlist"
              >
                <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 flex h-3.5 w-3.5 sm:h-4 sm:w-4 items-center justify-center rounded-full bg-red-500 text-[9px] sm:text-[10px] font-bold text-white">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-1.5 sm:p-2 text-gray-700 hover:text-black transition-colors"
                title="Shopping Cart"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                {totalCartCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 flex h-3.5 w-3.5 sm:h-4 sm:w-4 items-center justify-center rounded-full bg-gray-900 text-[9px] sm:text-[10px] font-bold text-white">
                    {totalCartCount}
                  </span>
                )}
              </Link>

              {/* Account Dropdown */}
              <div className="relative">
                {user ? (
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-1.5 p-1 rounded-full hover:bg-gray-100 transition-colors text-gray-700 cursor-pointer"
                    aria-label="User Account"
                  >
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-900 text-white flex items-center justify-center text-[10px] sm:text-xs font-semibold uppercase">
                      {user.name ? user.name.slice(0, 2).toUpperCase() : 'US'}
                    </div>
                    <span className="hidden md:inline-block text-xs font-medium text-gray-800">
                      {user.name}
                    </span>
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="text-xs font-semibold text-gray-800 hover:text-black border border-gray-300 px-3 py-1.5 rounded-sm transition-colors"
                  >
                    Sign In
                  </Link>
                )}

                {/* Dropdown Menu */}
                {user && userDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-sm shadow-lg py-1.5 z-50 text-xs text-gray-700"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-3 py-2 border-b border-gray-100 font-medium text-gray-900 text-left">
                      Signed in as <br />
                      <span className="font-semibold text-gray-600 truncate block">{user.email}</span>
                      <span className="inline-block bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded-xs mt-1 uppercase">
                        {user.role}
                      </span>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 hover:bg-gray-50 transition-colors text-left"
                    >
                      <User className="w-3.5 h-3.5" /> My Profile
                    </Link>
                    <Link
                      to="/orders"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 hover:bg-gray-50 transition-colors text-left"
                    >
                      <Package className="w-3.5 h-3.5" /> My Orders
                    </Link>
                    <Link
                      to="/wishlist"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 hover:bg-gray-50 transition-colors text-left"
                    >
                      <Heart className="w-3.5 h-3.5" /> Saved Items
                    </Link>
                    {user.role === 'admin' && (
                      <Link
                        to="/admin"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-emerald-700 font-semibold hover:bg-emerald-50 transition-colors border-t border-gray-100 text-left"
                      >
                        <Shield className="w-3.5 h-3.5" /> Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        logout();
                        navigate('/login');
                      }}
                      className="w-full text-left flex items-center gap-2.5 px-3 py-2 text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Search Bar Expansion */}
          {showMobileSearch && (
            <div className="p-2 border-t border-gray-100 bg-gray-50 sm:hidden">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-sm py-2 pl-9 pr-8 text-xs text-gray-900 focus:outline-none focus:border-gray-900"
                  autoFocus
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setShowMobileSearch(false)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

        </div>
      </header>

      {/* Mobile Side Drawer Menu */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
};
