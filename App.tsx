
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import WhatToExpect from './components/WhatToExpect';
import TargetAudience from './components/TargetAudience';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';

const App: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      
      if (scrollHeight > 0) {
        const scrolled = (scrollTop / scrollHeight) * 100;
        setScrollProgress(scrolled);
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full relative">
      <ScrollProgress progress={scrollProgress} />
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <WhatToExpect />
        <TargetAudience />
        <Testimonials />
        <Team />
        <Blog />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default App;
