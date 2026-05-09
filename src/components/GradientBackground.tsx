import { useEffect, useState } from 'react';

interface GradientBackgroundProps {
  className?: string;
}

export function GradientBackground({ className = '' }: GradientBackgroundProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Animated gradient orbs with scroll-based movement */}
      <div 
        className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob transition-transform duration-1000 ease-out"
        style={{ 
          transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.05}px)` 
        }}
      />
      <div 
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000 transition-transform duration-1000 ease-out"
        style={{ 
          transform: `translate(${-scrollY * 0.08}px, ${-scrollY * 0.03}px)` 
        }}
      />
      <div 
        className="absolute -top-40 left-1/2 w-80 h-80 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000 transition-transform duration-1000 ease-out"
        style={{ 
          transform: `translate(${scrollY * 0.06}px, ${scrollY * 0.04}px)` 
        }}
      />
      
      {/* Dark mode variants with scroll effects */}
      <div 
        className="absolute top-1/4 right-1/4 w-72 h-72 bg-gradient-to-r from-blue-600/30 to-purple-700/30 rounded-full filter blur-2xl opacity-50 animate-pulse-slow dark:block hidden transition-transform duration-1000 ease-out"
        style={{ 
          transform: `translate(${-scrollY * 0.05}px, ${scrollY * 0.02}px)` 
        }}
      />
      <div 
        className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-purple-600/30 to-pink-700/30 rounded-full filter blur-2xl opacity-50 animate-pulse-slow dark:block hidden animation-delay-3000 transition-transform duration-1000 ease-out"
        style={{ 
          transform: `translate(${scrollY * 0.07}px, ${-scrollY * 0.03}px)` 
        }}
      />
      
      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-white/10 dark:bg-black/20 backdrop-blur-3xl" />
    </div>
  );
}