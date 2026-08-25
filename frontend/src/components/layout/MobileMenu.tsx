import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Heart, ShoppingBag, User, Shield, ChevronRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const { cart, wishlist } = useShop();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleNavClick = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto">
        {/* Drawer Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <span className="font-serif text-2xl font-bold tracking-widest text-gray-900">
            VELORA
          </span>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-black transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Categories / Navigation Links */}
        <div className="py-4 px-2 flex-1">
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Categories
          </p>

          {[
            { label: 'Men', path: '/products?gender=Men' },
            { label: 'Women', path: '/products?gender=Women' },
            { label: 'Kids', path: '/products?gender=Kids' },
            { label: 'Accessories', path: '/products?category=Accessories' },
            { label: 'Contact Us', path: '/contact' }
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.path)}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50 rounded-sm transition-colors text-left"
            >
              <span>{item.label}</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
          ))}

          <hr className="my-4 border-gray-100" />

          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Account & Support
          </p>

          <button
            onClick={() => handleNavClick('/wishlist')}
            className="w-full flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-sm"
          >
            <span className="flex items-center gap-3">
              <Heart className="w-4 h-4 text-gray-500" /> Wishlist
            </span>
            {wishlist.length > 0 && (
              <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full font-bold">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            onClick={() => handleNavClick('/cart')}
            className="w-full flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-sm"
          >
            <span className="flex items-center gap-3">
              <ShoppingBag className="w-4 h-4 text-gray-500" /> Shopping Bag
            </span>
            {totalCartCount > 0 && (
              <span className="bg-gray-900 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                {totalCartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => handleNavClick('/orders')}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-sm"
          >
            <User className="w-4 h-4 text-gray-500" /> My Orders
          </button>

          <button
            onClick={() => handleNavClick('/admin')}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 rounded-sm mt-2"
          >
            <Shield className="w-4 h-4" /> Admin Portal
          </button>
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 text-xs text-gray-500">
          <p>© 2026 VELORA Inc. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};
