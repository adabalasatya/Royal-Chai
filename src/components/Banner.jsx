import React from 'react';

const Banner = () => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-chai-deep-brown via-chai-warm to-chai-deep-brown mb-12">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=1600')] opacity-20 bg-cover bg-center"></div>
      
      <div className="relative z-10 p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-8 md:mb-0">
          <div className="inline-block px-4 py-2 bg-chai-gold/20 rounded-full mb-6 border border-chai-gold/30">
            <span className="text-chai-cream text-sm font-medium">✨ Premium Edition</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-chai-cream mb-4 leading-tight">
            Taste the<br />
            <span className="text-chai-gold">Royal Heritage</span>
          </h2>
          <p className="text-chai-cream/80 text-lg mb-8 max-w-lg">
            Centuries of tradition in every sip. Experience the authentic royal Indian chai recipe, perfected for the modern connoisseur.
          </p>
          
          <div className="flex items-center space-x-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-chai-gold">24</div>
              <div className="text-sm text-chai-cream/70">Spices</div>
            </div>
            <div className="h-12 w-px bg-chai-gold/30"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-chai-gold">7</div>
              <div className="text-sm text-chai-cream/70">Generations</div>
            </div>
            <div className="h-12 w-px bg-chai-gold/30"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-chai-gold">1</div>
              <div className="text-sm text-chai-cream/70">Perfect Blend</div>
            </div>
          </div>
        </div>
        
        <div className="md:w-1/2 flex justify-center">
          <div className="relative">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-chai-gold/50 overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-chai-gold/30 to-chai-warm/30"></div>
              <div className="absolute inset-4 bg-[url('https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=800')] bg-cover bg-center rounded-full"></div>
            </div>
            
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-chai-cream rounded-full border-4 border-chai-gold flex items-center justify-center shadow-xl">
              <span className="text-chai-deep-brown font-serif font-bold text-lg">Instant<br />Premium</span>
            </div>
            
            <div className="absolute -bottom-6 -left-6 animate-float">
              <div className="w-16 h-16 bg-chai-gold/20 rounded-full backdrop-blur-sm border border-chai-gold/30 flex items-center justify-center">
                <div className="text-3xl text-chai-gold">☕</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;