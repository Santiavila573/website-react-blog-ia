
import React, { useState, useEffect, useRef } from 'react';

const Blog: React.FC = () => {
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
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section 
      id="blog-section" 
      ref={sectionRef}
      className={`py-20 md:py-32 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-6">
          Desde Nuestro <span className="gradient-text">Blog</span>
        </h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed">
          ¡Estamos construyendo algo increíble! Nuestro blog se lanzará pronto, lleno de artículos detallados, tutoriales y las últimas reflexiones sobre el universo de la IA. Vuelve pronto para no perderte nada.
        </p>
        <div className="mt-8 text-2xl font-orbitron text-cyan-400 animate-pulse">
          Próximamente...
        </div>
      </div>
    </section>
  );
};

export default Blog;
