
import React, { useState, useEffect } from 'react';

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const Newsletter: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  const sectionRef = React.useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
      }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => {
      if (sectionRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (name && email) {
      // Simulate API call
      console.log('Subscribing:', { name, email });
      setIsSubscribed(true);
    }
  };

  return (
    <section 
      id="newsletter-section" 
      ref={sectionRef}
      className={`py-20 md:py-32 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="max-w-3xl mx-auto text-center p-8 rounded-xl bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 shadow-2xl shadow-purple-500/10 animate-levitate">
        {!isSubscribed ? (
          <>
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-4">
              Suscríbete a <span className="gradient-text">IA Horizon</span>
            </h2>
            <p className="text-gray-300 mb-8 max-w-md mx-auto">
              Recibe las últimas noticias y análisis de IA directamente en tu bandeja de entrada, dos veces por semana.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
                required
                className="form-input w-full sm:w-auto flex-grow px-4 py-3 rounded-md text-white placeholder-gray-400 focus:outline-none"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tu email"
                required
                className="form-input w-full sm:w-auto flex-grow px-4 py-3 rounded-md text-white placeholder-gray-400 focus:outline-none"
              />
              <button
                type="submit"
                className="px-8 py-3 font-bold text-lg text-black bg-cyan-400 rounded-md shadow-lg shadow-cyan-500/30 hover:bg-white hover:shadow-cyan-500/50 transition-all duration-300"
              >
                Suscribirme
              </button>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center p-8 transition-opacity duration-500">
             <CheckIcon />
            <h3 className="font-orbitron text-2xl md:text-3xl font-bold mt-6 mb-2 text-green-400">¡Gracias por suscribirte!</h3>
            <p className="text-gray-300 text-lg">
              Recibirás tu primer newsletter este martes o jueves. ¡Bienvenido al futuro!
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Newsletter;