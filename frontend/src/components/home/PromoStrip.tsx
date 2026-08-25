import React from 'react';
import { Truck, RotateCcw, Sparkles, ShieldCheck } from 'lucide-react';

export const PromoStrip: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white py-3.5 px-4 text-xs font-medium tracking-wider uppercase border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center md:justify-between gap-4 text-center">
        <div className="flex items-center gap-2 text-gray-200">
          <Truck className="w-4 h-4 text-gray-400" />
          <span>FREE SHIPPING ON ORDERS ABOVE ₹999</span>
        </div>
        <span className="hidden md:inline text-gray-600">•</span>
        <div className="flex items-center gap-2 text-gray-200">
          <RotateCcw className="w-4 h-4 text-gray-400" />
          <span>15-DAY HASSLE-FREE RETURNS</span>
        </div>
        <span className="hidden md:inline text-gray-600">•</span>
        <div className="flex items-center gap-2 text-gray-200">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>NEW SEASON COLLECTION NOW LIVE</span>
        </div>
        <span className="hidden lg:inline text-gray-600">•</span>
        <div className="hidden lg:flex items-center gap-2 text-gray-200">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>100% AUTHENTIC GUARANTEE</span>
        </div>
      </div>
    </div>
  );
};
