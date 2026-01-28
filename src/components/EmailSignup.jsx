import React, { useState } from 'react';
import { IoIosCheckmarkCircle } from 'react-icons/io';

const EmailSignup = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setEmail('');
    }
  };

  return (
    <div className="max-w-2xl mx-auto mb-16">
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-10 border border-chai-gold/30 shadow-xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-serif font-bold text-chai-deep-brown mb-4">
            Be Among the First to Experience
          </h2>
          <p className="text-gray-600">
            Join our exclusive list for launch updates, special offers, and early access
          </p>
        </div>

        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
            <IoIosCheckmarkCircle className="text-5xl text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-green-800 mb-2">Welcome to the Royal Circle!</h3>
            <p className="text-green-600">
              Thank you for subscribing. We'll send you exclusive updates and special offers.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-6 py-4 rounded-full border-2 border-chai-gold/30 bg-white/80 backdrop-blur-sm focus:outline-none focus:border-chai-gold focus:ring-2 focus:ring-chai-gold/20 placeholder-gray-500"
                required
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-chai-gold text-balck border border-yellow-200 px-8 py-4 rounded-full font-medium hover:bg-yellow-600 transition-all duration-300 transform hover:scale-105 shadow-lg text-lg"
            >
              Reserve My Exclusive Access
            </button>
          </form>
        )}

        <div className="mt-8 pt-8 border-t border-chai-gold/20 text-center">
          <p className="text-sm text-gray-500">
            <span className="text-chai-gold">🔒</span> Your email is safe with us. No spam, ever.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmailSignup;