import React from 'react';
import { Instagram, Twitter, Facebook, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 22h20L12 2zm0 3.5L18.5 20h-13L12 5.5z"/>
              </svg>
              <span className="font-bold text-lg text-gray-900">Sportswear Co.</span>
            </div>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Empowering athletes everywhere with innovative sportswear tailored for every movement.
            </p>
            <div className="flex space-x-4">
              <Globe size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
              <Instagram size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
              <Twitter size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
              <Facebook size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Shop</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="hover:text-blue-600 cursor-pointer">Men's Apparel</li>
              <li className="hover:text-blue-600 cursor-pointer">Women's Apparel</li>
              <li className="hover:text-blue-600 cursor-pointer">Footwear</li>
              <li className="hover:text-blue-600 cursor-pointer">Accessories</li>
              <li className="hover:text-blue-600 cursor-pointer">New Arrivals</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Help</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="hover:text-blue-600 cursor-pointer">Order Status</li>
              <li className="hover:text-blue-600 cursor-pointer">Shipping & Delivery</li>
              <li className="hover:text-blue-600 cursor-pointer">Returns</li>
              <li className="hover:text-blue-600 cursor-pointer">Size Guide</li>
              <li className="hover:text-blue-600 cursor-pointer">Contact Us</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="hover:text-blue-600 cursor-pointer">About Us</li>
              <li className="hover:text-blue-600 cursor-pointer">Careers</li>
              <li className="hover:text-blue-600 cursor-pointer">Sustainability</li>
              <li className="hover:text-blue-600 cursor-pointer">Press</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2024 Sportswear Co. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-gray-600 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-600 cursor-pointer">Terms of Use</span>
            <span className="hover:text-gray-600 cursor-pointer">Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;