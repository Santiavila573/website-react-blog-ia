
import React, { useState, useEffect, useRef } from 'react';

const About: React.FC = () => {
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
      id="about-section" 
      ref={sectionRef}
      className={`py-20 md:py-32 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-6">
          ¿Qué es <span className="gradient-text">IA Horizon</span>?
        </h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed">
          IA Horizon es tu brújula en el vertiginoso mundo de la inteligencia artificial. Nuestra misión es desmitificar los avances complejos y ofrecerte análisis claros, noticias de vanguardia y perspectivas de expertos, todo directamente en tu bandeja de entrada. Creemos que el conocimiento sobre IA debe ser accesible para todos, desde entusiastas hasta profesionales, para que juntos podamos navegar y dar forma al futuro.
        </p>
      </div>
    </section>
  );
};

export default About;
