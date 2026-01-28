
import React from 'react';

const Features = () => {
  const features = [
    {
      icon: '👑',
      title: 'Royal Recipe',
      desc: 'Authentic blend from palace kitchens'
    },
    {
      icon: '🌱',
      title: 'Natural Ingredients',
      desc: '24 handpicked spices & premium tea leaves'
    },
    {
      icon: '⚡',
      title: 'Instant Perfection',
      desc: 'Brew like royalty in 60 seconds'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
      {features.map((feature, index) => (
        <div key={index} className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-chai-gold/20 text-center hover:shadow-lg transition-shadow">
          <div className="text-4xl mb-4">{feature.icon}</div>
          <h3 className="font-serif font-bold text-xl text-chai-deep-brown mb-2">{feature.title}</h3>
          <p className="text-gray-600">{feature.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default Features;