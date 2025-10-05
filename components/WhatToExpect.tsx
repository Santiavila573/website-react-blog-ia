
import React, { useState, useEffect, useRef } from 'react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-center mb-12">
        {children}
    </h2>
);

const WhatToExpect: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section 
      id="what-to-expect-section" 
      ref={sectionRef}
      className={`py-20 md:py-32 transition-opacity duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle>
          ¿Qué Esperar en Tu <span className="gradient-text">Bandeja de Entrada?</span>
        </SectionTitle>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h3 className="font-orbitron text-2xl font-bold mb-4">Conciso, Relevante y Sin Relleno</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Cada martes y jueves, recibirás una edición cuidadosamente curada. Olvídate del desorden; te ofrecemos contenido directo y valioso que puedes leer en menos de 5 minutos.
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <svg className="w-6 h-6 text-cyan-400 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span><strong>Análisis Clave:</strong> El "porqué" detrás de las noticias más importantes.</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-cyan-400 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span><strong>Herramientas y Recursos:</strong> Descubrimientos de software, datasets y tutoriales.</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-cyan-400 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span><strong>Mirada al Futuro:</strong> Reflexiones sobre las tendencias que marcarán la próxima década.</span>
              </li>
            </ul>
          </div>
          <div className={`transition-all duration-700 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-lg p-6 transform hover:scale-105 transition-transform duration-300 shadow-2xl shadow-purple-500/10">
                <div className="flex items-center mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex-shrink-0"></div>
                    <div className="ml-3">
                        <h4 className="font-orbitron font-bold text-lg">IA Horizon</h4>
                        <p className="text-sm text-gray-400">Edición Semanal</p>
                    </div>
                </div>
                <div className="space-y-3">
                    <div className="w-full h-4 bg-gray-700 rounded-full animate-pulse"></div>
                    <div className="w-3/4 h-4 bg-gray-700 rounded-full animate-pulse delay-150"></div>
                    <div className="w-full h-4 bg-gray-700 rounded-full animate-pulse delay-300"></div>
                     <div className="w-1/2 h-4 bg-gray-700 rounded-full animate-pulse delay-500"></div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatToExpect;