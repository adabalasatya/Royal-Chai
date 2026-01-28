import React from 'react';
import { FaInstagram, FaFacebookF, FaTwitter, FaPinterestP } from 'react-icons/fa';
import Logo from './Logo';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { icon: <FaInstagram />, label: 'Instagram' },
    { icon: <FaFacebookF />, label: 'Facebook' },
    { icon: <FaTwitter />, label: 'Twitter' },
    { icon: <FaPinterestP />, label: 'Pinterest' }
  ];

  // Determine launch season based on current month
  const getLaunchSeason = () => {
    const month = new Date().getMonth();
    if (month >= 0 && month <= 2) return `Spring ${currentYear}`;
    if (month >= 3 && month <= 5) return `Summer ${currentYear}`;
    if (month >= 6 && month <= 8) return `Fall ${currentYear}`;
    return `Winter ${currentYear + 1}`;
  };

  return (
    <footer className="border-t border-chai-gold/20 pt-8">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0">
          <Logo />
          <p className="mt-2 text-sm text-gray-600 max-w-md">
            Premium instant chai tea premix inspired by royal Indian households. 
            Bringing centuries of tradition to your cup.
          </p>
        </div>

        <div>
          <div className="flex space-x-4 mb-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href="#"
                className="w-12 h-12 rounded-full bg-chai-gold/10 hover:bg-chai-gold/20 border border-chai-gold/30 flex items-center justify-center text-chai-warm hover:text-chai-gold transition-all hover:scale-110"
                aria-label={social.label}
              >
                <span className="text-xl">{social.icon}</span>
              </a>
            ))}
          </div>
          <div className="text-center md:text-right">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-chai-gold/5 rounded-full">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm font-medium text-chai-warm">
                Launching {getLaunchSeason()}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-chai-gold/10 text-center text-sm text-gray-500">
        <p>© {currentYear} Royal Chai. All rights reserved. | The Imperial Brew</p>
        {/* Optional: Show when the page was last updated */}
        <p className="text-xs mt-1 text-gray-400">
          Last updated: {new Date().toLocaleDateString('en-US', { 
            month: 'long', 
            day: 'numeric', 
            year: 'numeric' 
          })}
        </p>
      </div>
    </footer>
  );
};

export default Footer;