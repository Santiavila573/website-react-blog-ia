
import React, { useState, useEffect, useRef } from 'react';

const BrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.871 14.896c.26-.227.532-.44.814-.642a13.344 13.344 0 011.622-1.031c.324-.175.658-.34.996-.492a11.435 11.435 0 013.39-.73C14.075 12 16.5 12.158 18 13.5c1.5 1.342 1.5 3.5 1.5 3.5s0 1.642-1.5 2.5c-1.5.858-3.925.642-6.324-.218a11.463 11.463 0 01-4.272-3.832c-.3-.424-.582-.862-.84-1.314z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.871 14.896A11.432 11.432 0 014.5 12c0-2.13.583-4.133 1.626-5.874M16.5 21c-1.084 0-2.12-.225-3.075-.642M9 3.437A9.002 9.002 0 0112 3c2.396 0 4.597.932 6.225 2.437M12 9a3 3 0 100-6 3 3 0 000 6z" /></svg>;
const NewsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3h2m-4 6V5m0 0h-2m4 0a2 2 0 012 2v1" /></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a3.004 3.004 0 015.288 0M12 14a3 3 0 100-6 3 3 0 000 6z" /></svg>;

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode; delay: string; isVisible: boolean }> = ({ icon, title, children, delay, isVisible }) => {
    return (
        <div className={`card-hover-effect bg-gray-900/50 backdrop-blur-sm border-gray-700/50 rounded-lg p-6 text-center transform hover:-translate-y-2 transition-all duration-500 ${delay} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {icon}
            <h3 className="font-orbitron text-xl font-bold mb-3">{title}</h3>
            <p className="text-gray-400">{children}</p>
        </div>
    );
}

const Features: React.FC = () => {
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
      id="features-section" 
      ref={sectionRef}
      className={`py-20 md:py-32 transition-opacity duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold">
                Contenido Exclusivo en Cada <span className="gradient-text">Edición</span>
            </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard title="Análisis Profundo" icon={<BrainIcon />} delay="delay-100" isVisible={isVisible}>
                Vamos más allá de los titulares. Desglosamos los papers, tecnologías y debates más complejos para darte una comprensión clara y profunda.
            </FeatureCard>
            <FeatureCard title="Noticias de Vanguardia" icon={<NewsIcon />} delay="delay-300" isVisible={isVisible}>
                Filtramos el ruido y te traemos las noticias y lanzamientos que realmente importan, desde los gigantes tecnológicos hasta las startups más innovadoras.
            </FeatureCard>
            <FeatureCard title="Entrevistas con Expertos" icon={<UsersIcon />} delay="delay-500" isVisible={isVisible}>
                Conversamos con investigadores, desarrolladores y líderes de opinión que están construyendo el futuro de la IA, ofreciéndote perspectivas únicas.
            </FeatureCard>
        </div>
      </div>
    </section>
  );
};

export default Features;