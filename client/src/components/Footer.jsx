import { Link } from 'react-router-dom';
import { ShoppingBag, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="bg-primary-600 p-1.5 rounded-lg">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-700 to-primary-500 bg-clip-text text-transparent">
                AgriConnect
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Connecting farmers directly with buyers for a more transparent, sustainable, and fresh future.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-primary-600 cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-primary-600 cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-primary-600 cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-primary-600 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-500 hover:text-primary-600 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-500 hover:text-primary-600 transition-colors">Contact</Link></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Services</h4>
            <ul className="space-y-4">
              <li><Link to="/marketplace" className="text-gray-500 hover:text-primary-600 transition-colors">Marketplace</Link></li>
              <li><Link to="/register" className="text-gray-500 hover:text-primary-600 transition-colors">Sell Products</Link></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">Quality Control</a></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">Logistics</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; 2026 AgriConnect Market Inc. All rights reserved.</p>
            <div className="mt-4 md:mt-0 flex space-x-6">
                <a href="#" className="hover:text-primary-600 transition-colors">Privacy</a>
                <a href="#" className="hover:text-primary-600 transition-colors">Terms</a>
                <a href="#" className="hover:text-primary-600 transition-colors">Cookies</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
