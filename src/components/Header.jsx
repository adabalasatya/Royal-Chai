import React, { useState, useEffect } from 'react';
import Logo from './Logo';

const Header = () => {
  const [pulse, setPulse] = useState(true);
  const [rotation, setRotation] = useState(0);

  // Pulse animation toggle
  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(prev => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Subtle rotation animation
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Sparkle component for decorative effect - Fixed version
  const Sparkle = ({ size = 4, color = "chai-gold", delay = 0 }) => {
    // Convert color name to actual color value
    const getColorValue = (colorName) => {
      switch(colorName) {
        case 'chai-gold': return '#D4AF37';
        case 'amber-500': return '#F59E0B';
        case 'chai-warm': return '#A0522D';
        default: return '#D4AF37';
      }
    };

    return (
      <div 
        className="absolute rounded-full animate-ping"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          animationDelay: `${delay}ms`,
          backgroundColor: getColorValue(color),
          opacity: 0.7,
        }}
      />
    );
  };

  return (
    <header className="flex justify-between items-center mb-12">
      <Logo />
      
      {/* Enhanced Animated Launching Soon Badge */}
      <div className="hidden md:block relative group">
        {/* Background glow effect */}
        <div className="absolute inset-0 bg-chai-gold/20 rounded-full blur-xl animate-pulse"></div>
        
        {/* Animated ring */}
        <div 
          className="absolute -inset-2 border-2 border-chai-gold/30 rounded-full"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: 'transform 0.1s linear'
          }}
        />
        
        {/* Main badge with multiple animations */}
        <div className={`relative px-6 py-3 bg-gradient-to-r from-chai-gold/10 to-chai-warm/10 rounded-full border-2 border-chai-gold/30 backdrop-blur-sm
          ${pulse ? 'scale-105' : 'scale-100'} transition-all duration-1000 shadow-lg group-hover:shadow-2xl`}>
          
          {/* Decorative sparkles - Fixed */}
          <Sparkle size={3} color="chai-gold" delay={0} />
          <Sparkle size={3} color="chai-gold" delay={500} />
          <Sparkle size={3} color="amber-500" delay={1000} />
          <Sparkle size={3} color="amber-500" delay={1500} />
          
          {/* Text with shimmer effect */}
          <span className="relative text-chai-warm font-medium flex items-center space-x-2">
            <span className="animate-pulse">🚀</span>
            <span className="relative">
              Launching Soon
              <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-transparent via-chai-gold to-transparent animate-shimmer"></span>
            </span>
            <span className="animate-bounce">🎯</span>
          </span>
          
          {/* Floating particles */}
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
            <div className="flex space-x-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1 h-1 bg-chai-gold rounded-full animate-bounce"
                  style={{
                    animationDelay: `${i * 200}ms`,
                    animationDuration: '1.5s'
                  }}
                />
              ))}
            </div>
          </div>
        </div>
        
        {/* Tooltip on hover */}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
          <div className="bg-chai-deep-brown text-chai-cream text-xs px-3 py-1 rounded-lg whitespace-nowrap">
            Exclusive Launch Coming!
            <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-chai-deep-brown rotate-45"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;