import React from 'react';

const HeroSection = () => {
  return (
    <div className="text-center mb-12">
      <div className="inline-block animate-pulse mb-6">
        <div className="px-6 py-2 bg-gradient-to-r from-chai-gold/20 to-chai-warm/20 rounded-full border border-chai-gold/30">
          <span className="text-chai-warm font-medium">🏆 Exclusive Premiere</span>
        </div>
      </div>
      <h1 className="text-5xl md:text-7xl font-serif font-bold text-chai-deep-brown mb-6">
        Brew the <span className="text-chai-gold">Royal</span> Tradition
      </h1>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
        Experience the authentic taste of royal Indian chai with our premium instant blend. 
        Centuries-old recipe meets modern convenience.
      </p>
    </div>
  );
};

export default HeroSection;