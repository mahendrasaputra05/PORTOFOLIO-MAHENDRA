import React from 'react';
import { Code2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full py-8 mt-12 border-t border-white/10 relative z-10 glass">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <Code2 className="text-brand-neon w-6 h-6" />
          <span className="font-poppins font-bold text-xl tracking-wide">
            Padang<span className="text-brand-purple">Dev</span>
          </span>
        </div>
        
        <p className="text-gray-400 text-sm text-center md:text-left">
          &copy; 2026 PadangDev. All rights reserved.
        </p>

        <div className="flex gap-6 text-sm text-gray-400">
          <a href="#" className="hover:text-brand-neon transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-brand-purple transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
