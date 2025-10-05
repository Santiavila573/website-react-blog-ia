import React, { useState, useEffect, useRef } from 'react';

const CodeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>;
const RocketIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const BookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;

const AudienceCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode; delay: string; isVisible: boolean }> = ({ icon, title, children, delay, isVisible }) => {
    return (
        <div className={`card-hover-effect bg-gray-900/50 backdrop-blur-sm border-gray-700/50 rounded-lg p-6 text-center transform hover:-translate-y-2 transition-all duration-500 ${delay} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {icon}
            <h3 className="font-orbitron text-xl font-bold mb-3">{title}</h3>
            <p className="text-gray-400">{children}</p>
        </div>
    );
}

const TargetAudience: React.FC = () => {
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
      id="audience-section" 
      ref={sectionRef}
      className={`py-20 md:py-32 bg-gray-900/20 transition-opacity duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold">
                Creado Para Mentes <span className="gradient-text">Curiosas</span>
            </h2>
             <p className="max-w-2xl mx-auto text-lg text-gray-300 leading-relaxed mt-4">
               Tanto si estás construyendo el futuro, liderando un equipo o simplemente fascinado por la IA, aquí tienes tu lugar.
            </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
            <AudienceCard title="Desarrolladores y Técnicos" icon={<CodeIcon />} delay="delay-100" isVisible={isVisible}>
                Mantente al día con las últimas APIs, modelos y técnicas de implementación para potenciar tus proyectos.
            </AudienceCard>
            <AudienceCard title="Emprendedores y Líderes" icon={<RocketIcon />} delay="delay-300" isVisible={isVisible}>
                Descubre casos de uso, estrategias de mercado y cómo la IA puede dar a tu negocio una ventaja competitiva.
            </AudienceCard>
            <AudienceCard title="Estudiantes y Entusiastas" icon={<BookIcon />} delay="delay-500" isVisible={isVisible}>
                Aprende los conceptos fundamentales, sigue los grandes debates y encuentra inspiración para tu carrera.
            </AudienceCard>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;