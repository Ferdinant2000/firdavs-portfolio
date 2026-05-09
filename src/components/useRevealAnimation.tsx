import { useEffect, useRef, useState } from 'react';

interface UseRevealAnimationOptions {
  threshold?: number;
  delay?: number;
  duration?: number;
}

export function useRevealAnimation({
  threshold = 0.1,
  delay = 0,
  duration = 600
}: UseRevealAnimationOptions = {}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      },
      { threshold }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, delay, isVisible]);

  const animationStyle = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
    transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
  };

  return { ref, isVisible, animationStyle };
}

// Компонент-обертка для анимации
interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, duration = 600, className = '' }: RevealProps) {
  const { ref, animationStyle } = useRevealAnimation({ delay, duration });
  
  return (
    <div 
      ref={ref as React.RefObject<HTMLDivElement>} 
      style={animationStyle}
      className={className}
    >
      {children}
    </div>
  );
}