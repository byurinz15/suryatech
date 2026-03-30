import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import DashboardMockup from './components/DashboardMockup';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="font-sans text-gray-800 bg-white min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <DashboardMockup />
      <Footer />
    </div>
  );
}
