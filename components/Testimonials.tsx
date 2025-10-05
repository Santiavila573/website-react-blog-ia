import React, { useState, useEffect, useRef } from 'react';
import { Testimonial } from '../types';

const testimonialData: Testimonial[] = [
    {
        quote: "IA Horizon es mi fuente #1 para entender qué está pasando en el mundo de la IA. Directo al grano y siempre revelador.",
        author: "Elena Rodríguez",
        title: "Lead AI Engineer @ TechCorp",
        avatar: "https://picsum.photos/seed/elena/100/100"
    },
    {
        quote: "Como fundador, no tengo tiempo para leer todo. Este newsletter me da exactamente lo que necesito para tomar decisiones estratégicas.",
        author: "Carlos Gutierrez",
        title: "Fundador de Innovatech",
        avatar: "https://picsum.photos/seed/carlos/100/100"
    },
    {
        quote: "Finalmente, un recurso que explica temas complejos de IA de una forma que puedo entender y aplicar en mis estudios.",
        author: "Sofía Morales",
        title: "Estudiante de Ciencias de la Computación",
        avatar: "https://picsum.photos/seed/sofia/100/100"
    }
]

const TestimonialCard: React.FC<{ testimonial: Testimonial; delay: string; isVisible: boolean }> = ({ testimonial, delay, isVisible }) => {
    return (
        <div className={`card-hover-effect bg-gray-900/50 backdrop-blur-sm border-gray-700/50 rounded-lg p-6 flex flex-col transform hover:-translate-y-2 transition-all duration-500 ease-out ${delay} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="flex-grow">
                <svg className="w-10 h-10 text-purple-400 mb-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10.42 2.88a.75.75 0 00-1.296-.76L1.474 11.25a.75.75 0 000 1.06l7.65 9.125a.75.75 0 001.296-.76L4.85 12h5.57a.75.75 0 000-1.5H4.85l5.57-7.62zM18.42 2.88a.75.75 0 00-1.296-.76L9.474 11.25a.75.75 0 000 1.06l7.65 9.125a.75.75 0 001.296-.76L12.85 12h5.57a.75.75 0 000-1.5h-5.57l5.57-7.62z"></path></svg>
                <p className="text-gray-300 italic">"{testimonial.quote}"</p>
            </div>
            <div className="flex items-center mt-6">
                <img src={testimonial.avatar} alt={testimonial.author} className="w-12 h-12 rounded-full object-cover" />
                <div className="ml-4">
                    <p className="font-bold text-white">{testimonial.author}</p>
                    <p className="text-sm text-gray-400">{testimonial.title}</p>
                </div>
            </div>
        </div>
    );
};


const Testimonials: React.FC = () => {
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
      id="testimonials-section" 
      ref={sectionRef}
      className={`py-20 md:py-32 transition-opacity duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold">
                Lo que Dicen Nuestros <span className="gradient-text">Lectores</span>
            </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
           {testimonialData.map((testimonial, index) => (
                <TestimonialCard 
                    key={testimonial.author}
                    testimonial={testimonial} 
                    delay={`delay-${index * 200}`}
                    isVisible={isVisible}
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;