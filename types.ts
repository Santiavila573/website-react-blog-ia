// FIX: All JSX-related code has been removed from this file to resolve a project-wide type resolution issue.
// The 'lottie-player' type definition was moved to components/Hero.tsx where the component is used.

export interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  title: string;
  avatar: string;
}

export interface TeamMember {
  name: string;
  role: string;
  avatar: string;
  social: {
    twitter?: string;
    linkedin?: string;
  };
}

export interface FAQItem {
  question: string;
  answer: string;
}