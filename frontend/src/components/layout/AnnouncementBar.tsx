import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AnnouncementBar: React.FC = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-gray-100 border-b border-gray-200 text-gray-800 text-xs py-2 px-4 transition-all relative">
      <div className="max-w-7xl mx-auto flex items-center justify-center text-center">
        <span className="font-normal">
          Inside: Free shipping and get 10% off on your next purchase{' '}
          <Link to="/products" className="font-semibold underline hover:text-black ml-1">
            Inside Store &gt;
          </Link>
        </span>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-4 text-gray-500 hover:text-gray-900 transition-colors p-1"
          aria-label="Close Announcement"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
