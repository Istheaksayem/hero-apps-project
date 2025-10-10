import React from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0B0F19] text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Logo and Name */}
        <div className="flex items-center gap-3">
          <img 
            src="/logo-D9NHcesw 1.png" 
            alt="Hero.io Logo" 
            className="w-10 h-10 object-contain"
          />
          <h2 className="text-xl font-bold text-white tracking-wide">HERO.IO</h2>
        </div>

      
        {/* Social Links */}
        <div className="flex gap-4 text-gray-400 text-lg">
          <a href="#" className="hover:text-[#632EE3] transition-colors"><FaFacebookF /></a>
          <a href="#" className="hover:text-[#632EE3] transition-colors"><FaTwitter /></a>
          <a href="#" className="hover:text-[#632EE3] transition-colors"><FaInstagram /></a>
          <a href="#" className="hover:text-[#632EE3] transition-colors"><FaLinkedinIn /></a>
        </div>
      </div>

      {/* Divider line */}
      <div className="max-w-6xl mx-auto border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
        <p>© 2025 HERO.IO — All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;