
import React, { useState } from 'react';

const NavLink: React.FC<{ 
  href: string; 
  children: React.ReactNode; 
  onClick?: () => void;
  className?: string;
}> = ({ href, children, onClick, className = '' }) => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
    if (onClick) {
      onClick();
    }
  };

  return (
    <a href={href} onClick={handleScroll} className={`text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-base font-medium nav-link-glow ${className}`}>
      {children}
    </a>
  );
};

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('hero-section')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const navLinks = [
    { href: "#about-section", label: "Nosotros" },
    { href: "#features-section", label: "Contenido" },
    { href: "#what-to-expect-section", label: "Qué Esperar" },
    { href: "#testimonials-section", label: "Testimonios" },
    { href: "#team-section", label: "Equipo" },
    { href: "#blog-section", label: "Blog" },
    { href: "#faq-section", label: "FAQ" },
    { href: "#newsletter-section", label: "Suscribirse" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/50 backdrop-blur-md">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        <a href="#hero-section" onClick={handleScrollToTop} className="font-orbitron text-2xl font-bold gradient-text">
          IA Horizon
        </a>
        <div className="hidden lg:flex items-center space-x-8">
           {navLinks.map(link => (
            <NavLink key={link.href} href={link.href}>{link.label}</NavLink>
          ))}
        </div>
        <div className="lg:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            aria-label="Toggle menu" 
            className="relative z-50 h-8 w-8 text-white focus:outline-none"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-5">
              <span className={`block absolute h-0.5 w-full bg-white transition-transform duration-300 ease-in-out ${isOpen ? 'rotate-45' : '-translate-y-2'}`}></span>
              <span className={`block absolute h-0.5 w-full bg-white transition-opacity duration-300 ease-in-out ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block absolute h-0.5 w-full bg-white transition-transform duration-300 ease-in-out ${isOpen ? '-rotate-45' : 'translate-y-2'}`}></span>
            </div>
          </button>
        </div>
      </nav>
      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-gray-900 transition-opacity duration-300 ease-in-out z-40 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={closeMenu}
      >
        <div
          className="flex flex-col items-center justify-start h-full w-full space-y-4 pt-20 pb-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-gray-800/90 rounded-lg p-6 max-w-sm w-full mx-4 flex flex-col space-y-4">
            {navLinks.map((link, index) => (
              <NavLink
               key={link.href}
               href={link.href}
               className={`text-white transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
               style={{ transitionDelay: isOpen ? `${index * 100}ms` : '0ms' }}
              >
                {link.label}
              </NavLink>
           ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
