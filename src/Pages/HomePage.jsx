import React from 'react';
import BackgroundElements from '../components/BackgroundElements';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import Banner from '../components/Banner';
import Features from '../components/Features';
import EmailSignup from '../components/EmailSignup';
import CountdownTimer from '../components/CountdownTimer';
import Footer from '../components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-chai-cream to-amber-50">
      <BackgroundElements />
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        <Header />
        
        <main className="max-w-6xl mx-auto">
          <HeroSection />
          <Banner />
          <Features />
          <EmailSignup />
          <CountdownTimer />
        </main>
        
        <Footer />
      </div>
    </div>
  );
}

export default App;