
import React, { useState, useEffect, useRef } from 'react';
import { TeamMember } from '../types';

const teamData: TeamMember[] = [
    {
        name: "Javier Moreno",
        role: "Editor Principal y Analista",
        avatar: "https://picsum.photos/seed/javier/400/400",
        social: {
            twitter: "#",
            linkedin: "#"
        }
    },
    {
        name: "Ana Castillo",
        role: "Investigadora y Curadora de Contenido",
        avatar: "https://picsum.photos/seed/ana/400/400",
        social: {
            twitter: "#",
            linkedin: "#"
        }
    }
];

const TwitterIcon: React.FC = () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>;
const LinkedInIcon: React.FC = () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg>;

const TeamMemberCard: React.FC<{ member: TeamMember; delay: string; isVisible: boolean }> = ({ member, delay, isVisible }) => {
    return (
        <div className={`text-center transition-all duration-500 ease-out ${delay} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative inline-block group">
                 <img src={member.avatar} alt={member.name} className="w-48 h-48 rounded-full object-cover mx-auto transition-transform duration-300 group-hover:scale-105" />
                 <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/50 to-purple-600/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <h3 className="font-orbitron text-xl font-bold mt-4">{member.name}</h3>
            <p className="text-cyan-400">{member.role}</p>
             <div className="flex justify-center space-x-4 mt-2">
                {member.social.twitter && <a href={member.social.twitter} className="text-gray-400 hover:text-white"><TwitterIcon /></a>}
                {member.social.linkedin && <a href={member.social.linkedin} className="text-gray-400 hover:text-white"><LinkedInIcon /></a>}
            </div>
        </div>
    );
};

const Team: React.FC = () => {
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
            id="team-section" 
            ref={sectionRef}
            className={`py-20 md:py-32 bg-gray-900/20 transition-opacity duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="font-orbitron text-3xl md:text-4xl font-bold">
                        Conoce a los <span className="gradient-text">Expertos</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-lg text-gray-300 leading-relaxed mt-4">
                        Somos un equipo de analistas y entusiastas de la IA apasionados por hacer que el conocimiento sea accesible.
                    </p>
                </div>
                <div className="flex flex-col md:flex-row justify-center items-center gap-16">
                    {teamData.map((member, index) => (
                        <TeamMemberCard 
                            key={member.name}
                            member={member}
                            delay={`delay-${index * 200 + 100}`}
                            isVisible={isVisible}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
