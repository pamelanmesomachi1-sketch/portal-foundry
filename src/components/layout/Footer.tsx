import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, Globe } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-20 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4d2aaa21-696a-44b0-8f08-d78783c8fea6/logo-4c7b864a-1782340997285.webp" 
              alt="WiCoNeT" 
              className="h-10 w-auto"
            />
            <span className="text-white font-black text-2xl tracking-tighter">WiCoNeT</span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs font-medium">
            Building the future of African commerce through secure, integrated, and community-driven marketplace solutions.
          </p>
          <div className="flex gap-4">
            <Facebook className="h-5 w-5 cursor-pointer hover:text-white transition-colors" />
            <Twitter className="h-5 w-5 cursor-pointer hover:text-white transition-colors" />
            <Instagram className="h-5 w-5 cursor-pointer hover:text-white transition-colors" />
            <Youtube className="h-5 w-5 cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>

        <div>
          <h3 className="text-white font-black text-sm uppercase tracking-widest mb-8">Navigation</h3>
          <ul className="space-y-4 text-sm font-bold">
            <li><Link to="/search" className="hover:text-white transition-colors">All Products</Link></li>
            <li><Link to="/map" className="hover:text-white transition-colors">Business Map</Link></li>
            <li><Link to="/seller/dashboard" className="hover:text-white transition-colors">Seller Center</Link></li>
            <li><Link to="/track-order" className="hover:text-white transition-colors">Track Order</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-black text-sm uppercase tracking-widest mb-8">Support</h3>
          <ul className="space-y-4 text-sm font-bold">
            <li><Link to="/help" className="hover:text-white transition-colors">Help Center</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-black text-sm uppercase tracking-widest mb-8">Contact</h3>
          <div className="space-y-4 text-sm font-bold">
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-primary" />
              <span className="text-slate-300">07048394726</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-primary" />
              <span className="text-slate-300">hello@wiconet.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="h-4 w-4 text-primary" />
              <span className="text-slate-300">Nigeria</span>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-slate-900 text-center text-[10px] font-black uppercase tracking-[0.3em]">
        <p>&copy; {new Date().getFullYear()} WiCoNeT Marketplace. Built by RN PAMELA.N.IYIAKIMO. Redefining Digital Commerce.</p>
      </div>
    </footer>
  );
};