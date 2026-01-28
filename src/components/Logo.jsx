import React from 'react';
import logoImage from '../assets/Logo.png'; 

const Logo = () => {
  return (
    <div className="flex items-center space-x-3">
      <div className="relative">
        {/* Image Logo */}
        <img 
          src={logoImage} 
          alt="Royal Chai Logo" 
          className="w-16 h-16 object-contain"
          onError={(e) => {
            // Fallback if image doesn't load
            e.target.style.display = 'none';
            e.target.parentElement.innerHTML = `
              <div class="w-16 h-16 bg-chai-gold rounded-full flex items-center justify-center">
                <div class="w-12 h-12 bg-chai-deep-brown rounded-full flex items-center justify-center">
                  <span class="text-chai-gold text-3xl font-serif font-bold">R</span>
                </div>
              </div>
            `;
          }}
        />
      </div>
      <div>
        <h1 className="text-2xl font-serif font-bold text-chai-deep-brown">Royal Chai</h1>
        <p className="text-sm text-chai-warm">The Imperial Brew</p>
      </div>
    </div>
  );
};

export default Logo;