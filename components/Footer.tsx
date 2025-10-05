
import React from 'react';

const SocialIcon: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300">
        {children}
    </a>
);

const FooterLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => {
    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <a href={href} onClick={handleScroll} className="text-base text-gray-300 hover:text-white">
            {children}
        </a>
    );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900/50 border-t border-gray-700/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
                <h3 className="font-orbitron text-2xl font-bold gradient-text">IA Horizon</h3>
                <p className="mt-2 text-gray-400 text-sm max-w-xs mx-auto md:mx-0">Navegando el futuro de la inteligencia artificial, juntos.</p>
                <div className="flex justify-center md:justify-start space-x-4 mt-4">
                    <SocialIcon href="#"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg></SocialIcon>
                    <SocialIcon href="#"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg></SocialIcon>
                    <SocialIcon href="#"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM8.21 10.89a.75.75 0 01.75-.75h6.08a.75.75 0 01.75.75v2.22a.75.75 0 01-.75.75H8.96a.75.75 0 01-.75-.75v-2.22z" clipRule="evenodd" /><path d="M11.13 8.53a.75.75 0 01.75-.75h.94a.75.75 0 01.75.75v.22a.75.75 0 01-.75.75h-.94a.75.75 0 01-.75-.75V8.53z" /></svg></SocialIcon>
                </div>
            </div>
            <div className="md:col-span-2">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                     <div>
                        <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Navegación</h3>
                        <ul className="mt-4 space-y-2">
                            <li><FooterLink href="#about-section">Nosotros</FooterLink></li>
                            <li><FooterLink href="#features-section">Contenido</FooterLink></li>
                            <li><FooterLink href="#testimonials-section">Testimonios</FooterLink></li>
                            <li><FooterLink href="#faq-section">FAQ</FooterLink></li>
                            <li><FooterLink href="#newsletter-section">Suscribirse</FooterLink></li>
                        </ul>
                    </div>
                     <div>
                        <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Comunidad</h3>
                        <ul className="mt-4 space-y-2">
                            <li><FooterLink href="#team-section">Nuestro Equipo</FooterLink></li>
                            <li><FooterLink href="#blog-section">Blog</FooterLink></li>
                            <li><a href="#" className="text-base text-gray-300 hover:text-white">Contacto</a></li>
                        </ul>
                    </div>
                     <div>
                        <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Legal</h3>
                        <ul className="mt-4 space-y-2">
                            <li><a href="#" className="text-base text-gray-300 hover:text-white">Política de Privacidad</a></li>
                            <li><a href="#" className="text-base text-gray-300 hover:text-white">Términos de Servicio</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center">
            <p className="text-base text-gray-400">&copy; {new Date().getFullYear()} IA Horizon. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
