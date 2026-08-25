import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Send, ChevronDown, MessageCircle } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { WHATSAPP_NUMBER, openWhatsApp } from '../../utils/whatsapp';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useShop();

  // Accordion toggle state for mobile footers
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      showToast('Thank you for subscribing to VELORA updates! ✨');
      setEmail('');
    }
  };

  return (
    <footer id="footer" className="bg-[#0A0F1D] text-white pt-12 md:pt-16 pb-12 border-t border-gray-800 w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Brand Header */}
        <div className="flex items-center justify-between gap-3 mb-8 md:mb-12 border-b border-gray-800 pb-6 md:pb-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-white text-gray-900 flex items-center justify-center font-serif font-bold text-lg">
              V
            </div>
            <span className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold tracking-widest text-white">
              VELORA
            </span>
          </div>

          <button
            onClick={() => {
              const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello VELORA Support! 👋 I need assistance.')}`;
              openWhatsApp(url);
            }}
            className="hidden sm:flex items-center gap-2 bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 px-3.5 py-1.5 rounded-full text-xs font-semibold hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" /> 24/7 WhatsApp Support
          </button>
        </div>

        {/* Multi-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-8 mb-12 md:mb-16 text-xs text-gray-400">
          
          {/* Column 1: Women */}
          <div className="border-b md:border-b-0 border-gray-800/80 pb-3 md:pb-0">
            <button
              onClick={() => toggleSection('women')}
              className="w-full flex items-center justify-between font-semibold text-sm text-white uppercase tracking-wider mb-2 md:mb-4 py-1 md:py-0 text-left"
            >
              <span>Women</span>
              <ChevronDown className={`w-4 h-4 md:hidden text-gray-400 transition-transform duration-300 ${openSections['women'] ? 'rotate-180 text-white' : ''}`} />
            </button>
            <ul className={`space-y-2.5 pt-1 md:pt-0 ${openSections['women'] ? 'block' : 'hidden md:block'}`}>
              <li><Link to="/products?gender=Women" className="hover:text-white transition-colors">All Women</Link></li>
              <li><Link to="/products?category=Dresses&amp;gender=Women" className="hover:text-white transition-colors">Dresses</Link></li>
              <li><Link to="/products?category=T-Shirts&amp;gender=Women" className="hover:text-white transition-colors">Tops &amp; Tees</Link></li>
              <li><Link to="/products?category=Bottoms&amp;gender=Women" className="hover:text-white transition-colors">Skirts &amp; Bottoms</Link></li>
              <li><Link to="/products?category=Jackets&amp;gender=Women" className="hover:text-white transition-colors">Jackets</Link></li>
            </ul>
          </div>

          {/* Column 2: Men */}
          <div className="border-b md:border-b-0 border-gray-800/80 pb-3 md:pb-0">
            <button
              onClick={() => toggleSection('men')}
              className="w-full flex items-center justify-between font-semibold text-sm text-white uppercase tracking-wider mb-2 md:mb-4 py-1 md:py-0 text-left"
            >
              <span>Men</span>
              <ChevronDown className={`w-4 h-4 md:hidden text-gray-400 transition-transform duration-300 ${openSections['men'] ? 'rotate-180 text-white' : ''}`} />
            </button>
            <ul className={`space-y-2.5 pt-1 md:pt-0 ${openSections['men'] ? 'block' : 'hidden md:block'}`}>
              <li><Link to="/products?gender=Men" className="hover:text-white transition-colors">All Men</Link></li>
              <li><Link to="/products?category=Shirts&amp;gender=Men" className="hover:text-white transition-colors">Casual Shirts</Link></li>
              <li><Link to="/products?category=T-Shirts&amp;gender=Men" className="hover:text-white transition-colors">T-Shirts</Link></li>
              <li><Link to="/products?category=Bottoms&amp;gender=Men" className="hover:text-white transition-colors">Bottoms &amp; Chinos</Link></li>
              <li><Link to="/products?category=Jackets&amp;gender=Men" className="hover:text-white transition-colors">Jackets &amp; Coats</Link></li>
            </ul>
          </div>

          {/* Column 3: Kids */}
          <div className="border-b md:border-b-0 border-gray-800/80 pb-3 md:pb-0">
            <button
              onClick={() => toggleSection('kids')}
              className="w-full flex items-center justify-between font-semibold text-sm text-white uppercase tracking-wider mb-2 md:mb-4 py-1 md:py-0 text-left"
            >
              <span>Kids</span>
              <ChevronDown className={`w-4 h-4 md:hidden text-gray-400 transition-transform duration-300 ${openSections['kids'] ? 'rotate-180 text-white' : ''}`} />
            </button>
            <ul className={`space-y-2.5 pt-1 md:pt-0 ${openSections['kids'] ? 'block' : 'hidden md:block'}`}>
              <li><Link to="/products?gender=Kids" className="hover:text-white transition-colors">All Kids</Link></li>
              <li><Link to="/products?gender=Kids" className="hover:text-white transition-colors">Kids Tops</Link></li>
              <li><Link to="/products?gender=Kids" className="hover:text-white transition-colors">Kids T-Shirts</Link></li>
              <li><Link to="/products?gender=Kids" className="hover:text-white transition-colors">Kids Jackets</Link></li>
            </ul>
          </div>

          {/* Column 4: Account & Orders */}
          <div className="border-b md:border-b-0 border-gray-800/80 pb-3 md:pb-0">
            <button
              onClick={() => toggleSection('account')}
              className="w-full flex items-center justify-between font-semibold text-sm text-white uppercase tracking-wider mb-2 md:mb-4 py-1 md:py-0 text-left"
            >
              <span>Account &amp; Orders</span>
              <ChevronDown className={`w-4 h-4 md:hidden text-gray-400 transition-transform duration-300 ${openSections['account'] ? 'rotate-180 text-white' : ''}`} />
            </button>
            <ul className={`space-y-2.5 pt-1 md:pt-0 ${openSections['account'] ? 'block' : 'hidden md:block'}`}>
              <li><Link to="/cart" className="hover:text-white transition-colors">Shopping Bag</Link></li>
              <li><Link to="/orders" className="hover:text-white transition-colors">My Orders &amp; Tracking</Link></li>
              <li><Link to="/wishlist" className="hover:text-white transition-colors">Saved Wishlist</Link></li>
              <li><Link to="/profile" className="hover:text-white transition-colors">My Profile</Link></li>
              <li><Link to="/checkout" className="hover:text-white transition-colors">Checkout</Link></li>
            </ul>
          </div>

          {/* Column 5: Quick Links */}
          <div className="border-b md:border-b-0 border-gray-800/80 pb-3 md:pb-0">
            <button
              onClick={() => toggleSection('support')}
              className="w-full flex items-center justify-between font-semibold text-sm text-white uppercase tracking-wider mb-2 md:mb-4 py-1 md:py-0 text-left"
            >
              <span>Help &amp; Shop</span>
              <ChevronDown className={`w-4 h-4 md:hidden text-gray-400 transition-transform duration-300 ${openSections['support'] ? 'rotate-180 text-white' : ''}`} />
            </button>
            <ul className={`space-y-2.5 pt-1 md:pt-0 ${openSections['support'] ? 'block' : 'hidden md:block'}`}>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact &amp; Support</Link></li>
              <li><Link to="/products?sort=newest" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link to="/products?discount=50" className="hover:text-white transition-colors">Steal Deals (Min 50% Off)</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Full Catalog</Link></li>
            </ul>
          </div>

          {/* Column 6: Stay In Touch (Newsletter Form) */}
          <div className="col-span-1 md:col-span-3 lg:col-span-1 pt-4 md:pt-0 text-left">
            <h4 className="font-semibold text-sm text-white uppercase tracking-wider mb-3 md:mb-4">
              Stay In Touch
            </h4>
            <p className="text-gray-400 mb-4 text-xs leading-relaxed">
              Subscribe to get exclusive promo updates, giveaways &amp; member discounts.
            </p>
            <form onSubmit={handleSubscribe} className="relative max-w-sm">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 rounded-sm py-2.5 pl-3 pr-10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-white transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white p-1 cursor-pointer"
                aria-label="Subscribe"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400 text-center md:text-left">
          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Customer Service</Link>
          </div>

          <p>© 2026 VELORA Luxury Fashion Inc. All rights reserved.</p>

          <div className="flex items-center gap-4 text-gray-400">
            <button
              onClick={() => {
                const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello VELORA Support!')}`;
                openWhatsApp(url);
              }}
              className="hover:text-emerald-400 transition-colors flex items-center gap-1 cursor-pointer"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
            <Link to="/contact" className="hover:text-white transition-colors" title="Contact Us">
              <Mail className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
