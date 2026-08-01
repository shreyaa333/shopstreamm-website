import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer = () => (
  <footer className="bg-ink text-white mt-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-2 md:grid-cols-5 gap-8">
      <div className="col-span-2">
        <span className="font-display text-2xl font-bold bg-petal-gradient bg-clip-text text-transparent">
          ShopStream
        </span>
        <p className="mt-3 text-sm text-white/50 max-w-xs">
          Premium Indian fashion in blush, rose, and cream. Considered pieces for everyday and festive wear.
        </p>
        <div className="flex gap-3 mt-5">
          {[Instagram, Facebook, Twitter, Mail].map((Icon, i) => (
            <a key={i} href="#" className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-petal-500 transition-colors">
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold text-white/90 mb-4">Shop</h4>
        <ul className="space-y-2 text-sm text-white/50">
          <li><Link to="/products?category=Women" className="hover:text-petal-300">Women</Link></li>
          <li><Link to="/products?category=Men" className="hover:text-petal-300">Men</Link></li>
          <li><Link to="/products?category=Kids" className="hover:text-petal-300">Kids</Link></li>
          <li><Link to="/products?category=Footwear" className="hover:text-petal-300">Footwear</Link></li>
          <li><Link to="/products?category=Beauty" className="hover:text-petal-300">Beauty</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-sm font-semibold text-white/90 mb-4">Help</h4>
        <ul className="space-y-2 text-sm text-white/50">
          <li><Link to="/track-order" className="hover:text-petal-300">Track Order</Link></li>
          <li><Link to="/returns-exchanges" className="hover:text-petal-300">Returns &amp; Exchanges</Link></li>
          <li><Link to="/shipping-info" className="hover:text-petal-300">Shipping Info</Link></li>
          <li><Link to="/contact" className="hover:text-petal-300">Contact Us</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-sm font-semibold text-white/90 mb-4">Company</h4>
        <ul className="space-y-2 text-sm text-white/50">
          <li><Link to="/about" className="hover:text-petal-300">About ShopStream</Link></li>
          <li><Link to="/careers" className="hover:text-petal-300">Careers</Link></li>
          <li><Link to="/privacy-policy" className="hover:text-petal-300">Privacy Policy</Link></li>
          <li><Link to="/terms-and-conditions" className="hover:text-petal-300">Terms of Service</Link></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-white/10 py-5 text-center text-xs text-white/30">
      © {new Date().getFullYear()} ShopStream. Crafted with care in India. [Replace with your registered business name]
    </div>
  </footer>
);

export default Footer;
