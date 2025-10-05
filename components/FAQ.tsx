
import React, { useState, useEffect, useRef } from 'react';
import { FAQItem } from '../types';

const faqData: FAQItem[] = [
    {
        question: "¿Con qué frecuencia recibiré el newsletter?",
        answer: "Recibirás IA Horizon dos veces por semana, todos los martes y jueves. Nos enfocamos en la calidad sobre la cantidad para asegurar que cada edición sea valiosa."
    },
    {
        question: "¿Es realmente gratis?",
        answer: "Sí, la suscripción a IA Horizon es completamente gratuita. Nuestra misión es hacer que el conocimiento de vanguardia en IA sea accesible para todos."
    },
    {
        question: "¿Puedo cancelar mi suscripción en cualquier momento?",
        answer: "Por supuesto. Cada correo que enviamos incluye un enlace para cancelar la suscripción con un solo clic, sin hacer preguntas. Tu bandeja de entrada es tuya."
    },
    {
        question: "¿Qué tipo de contenido no encontraré en el newsletter?",
        answer: "No encontrarás jerga innecesaria, rumores sin fundamento o contenido patrocinado disfrazado de noticias. Nos comprometemos con la integridad y la claridad."
    }
];

const FaqAccordionItem: React.FC<{ item: FAQItem; isOpen: boolean; onClick: () => void }> = ({ item, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-700/50">
            <button
                onClick={onClick}
                className="flex justify-between items-center w-full py-5 text-left font-semibold text-lg hover:text-cyan-400 transition-colors"
                aria-expanded={isOpen}
            >
                <span>{item.question}</span>
                <svg
                    className={`w-6 h-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            <div
                className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-in-out ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <p className="pt-2 pb-5 pr-4 text-gray-300">{item.answer}</p>
            </div>
        </div>
    );
};

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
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

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section 
            id="faq-section" 
            ref={sectionRef}
            className={`py-20 md:py-32 transition-opacity duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="font-orbitron text-3xl md:text-4xl font-bold">
                        Preguntas <span className="gradient-text">Frecuentes</span>
                    </h2>
                </div>
                <div className={`max-w-3xl mx-auto transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    {faqData.map((item, index) => (
                        <FaqAccordionItem 
                            key={index}
                            item={item}
                            isOpen={openIndex === index}
                            onClick={() => handleToggle(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;