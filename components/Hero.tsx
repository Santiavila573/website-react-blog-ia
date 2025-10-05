

import React, { useState, useEffect } from 'react';
import ParticleCanvas from './ParticleCanvas';

const Hero: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToCentralSection = () => {
    document.getElementById('audience-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero-section" className="relative flex flex-col items-center justify-center min-h-screen text-center z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
      <ParticleCanvas />
      <div className="relative z-10 w-full flex flex-col items-center">
        <h1 
          className={`font-orbitron font-black text-[2.75rem] leading-tight sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter transition-all duration-700 ease-out animate-levitate ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          IA <span className="gradient-text">Horizon</span>
        </h1>
        <p 
          className={`mt-6 text-lg md:text-xl text-gray-300 max-w-2xl transition-all duration-700 ease-out delay-200 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          Noticias, análisis y tendencias en la frontera de la inteligencia artificial.
        </p>
        <button
          onClick={scrollToCentralSection}
          className={`mt-10 px-8 py-4 font-bold text-lg text-white bg-transparent border-2 border-cyan-400 rounded-lg shadow-lg shadow-cyan-500/20 cta-button transition-all duration-700 ease-out delay-500 ${isMounted ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
        >
          Explorar Contenido
        </button>
      </div>
    </section>
  );
};

export default Hero;