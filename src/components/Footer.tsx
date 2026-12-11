import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-10 md:py-12 border-t border-white/5">
      <div className="container mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">

        {/* Logo Section */}
        <div className="flex items-center gap-3">
          
          {/* Logo */}
          <div className="transition-transform duration-300 hover:scale-105">
            <img 
              src="/logo.svg" 
              alt="Infinity Growth Tech Logo" 
              className="h-8 sm:h-10 w-auto"
            />
          </div>

          {/* Text */}
          <div className="flex flex-col">
            <span className="font-bold text-sm tracking-tighter uppercase">
              Infinity Growth Tech
            </span>
            <span className="text-xs text-green-400 tracking-wide">
              Architecting Business Growth
            </span>
          </div>

        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-xs text-center">
          © {new Date().getFullYear()} Infinity Growth Tech (Infinity Global Advisory). Architecting Business Growth.
        </p>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-gray-500 hover:text-green-400 transition-colors"><Youtube size={18} /></a>
          <a
            href={SOCIAL_LINKS.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-green-400 transition-colors"
          >
            <Facebook size={18} />
          </a>

          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-green-400 transition-colors"
          >
            <Instagram size={18} />
          </a>

          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-green-400 transition-colors"
          >
            <Linkedin size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
