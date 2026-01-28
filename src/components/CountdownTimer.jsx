import React, { useState, useEffect } from 'react';

const CountdownTimer = () => {
  const [countdown, setCountdown] = useState({ 
    days: 25, 
    hours: 8, 
    minutes: 42, 
    seconds: 15 
  });

  // Real-time countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              } else {
                // Countdown finished
                clearInterval(timer);
                return { days: 0, hours: 0, minutes: 0, seconds: 0 };
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format numbers with leading zeros
  const formatNumber = (num) => num.toString().padStart(2, '0');

  const timerItems = [
    { value: formatNumber(countdown.days), label: 'Days' },
    { value: formatNumber(countdown.hours), label: 'Hours' },
    { value: formatNumber(countdown.minutes), label: 'Minutes' },
    { value: formatNumber(countdown.seconds), label: 'Seconds' }
  ];

  return (
    <div className="text-center mb-16">
      <h3 className="text-2xl font-serif font-bold text-chai-deep-brown mb-8">
        {countdown.days === 0 && countdown.hours === 0 && countdown.minutes === 0 && countdown.seconds === 0 
          ? "Launching Now!" 
          : "Launching in"}
      </h3>
      <div className="flex justify-center space-x-4 md:space-x-8">
        {timerItems.map((item, index) => (
          <div key={index} className="text-center">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-b from-chai-gold to-amber-700 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-3xl md:text-4xl font-bold text-white">{item.value}</span>
            </div>
            <div className="mt-2 text-sm font-medium text-chai-warm">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountdownTimer;