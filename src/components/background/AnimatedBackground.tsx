import { useEffect, useState } from 'react';

interface AnimatedBackgroundProps {
  className?: string;
}

export function AnimatedBackground({ className = '' }: AnimatedBackgroundProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(scrollPosition / documentHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Функция для расчета позиции круга в зависимости от прогресса скролла (0% to 100%)
  const getCirclePosition = (baseX: number, baseY: number, index: number) => {
    // Движение на основе полного прогресса страницы
    const progressBasedX = baseX + (Math.sin(scrollProgress * Math.PI * 2 + index) * 15);
    const progressBasedY = baseY + (Math.cos(scrollProgress * Math.PI * 2 + index) * 10);

    return {
      x: Math.max(5, Math.min(95, progressBasedX)),
      y: Math.max(5, Math.min(95, progressBasedY))
    };
  };

  // Функция для расчета размера круга на основе прогресса
  const getCircleSize = (baseSize: number, index: number) => {
    const progressMultiplier = 0.8 + (scrollProgress * 0.4); // От 80% до 120% размера
    const pulseEffect = 1 + (Math.sin(scrollProgress * Math.PI * 4 + index) * 0.1);
    return baseSize * progressMultiplier * pulseEffect;
  };

  const circles = [
    {
      id: 1,
      baseX: 15,
      baseY: 15,
      baseSize: 280,
      animationDelay: 0
    },
    {
      id: 2,
      baseX: 85,
      baseY: 85,
      baseSize: 240,
      animationDelay: 1000
    },
    {
      id: 3,
      baseX: 20,
      baseY: 85,
      baseSize: 200,
      animationDelay: 2000
    },
    {
      id: 4,
      baseX: 80,
      baseY: 20,
      baseSize: 180,
      animationDelay: 1500
    },
    {
      id: 5,
      baseX: 10,
      baseY: 50,
      baseSize: 160,
      animationDelay: 2500
    },
    {
      id: 6,
      baseX: 90,
      baseY: 50,
      baseSize: 140,
      animationDelay: 3000
    }
  ];

  return (
    <div className={`fixed inset-0 overflow-hidden ${className}`}>
      {/* Brighter animated circles with levitation effect */}
      {circles.map((circle, index) => {
        const position = getCirclePosition(circle.baseX, circle.baseY, index);
        const size = getCircleSize(circle.baseSize, index);

        return (
          <div
            key={circle.id}
            className="absolute rounded-full transition-all duration-1000 ease-out animate-circle-float animate-circle-glow"
            style={{
              left: `${position.x}%`,
              top: `${position.y}%`,
              width: `${size}px`,
              height: `${size}px`,
              transform: `translate(-50%, -50%)`,
              animationDelay: `${circle.animationDelay}ms`,
              background: `linear-gradient(135deg, 
                var(--circle-${circle.id}-start), 
                var(--circle-${circle.id}-end)
              )`,
              mixBlendMode: 'normal',
              filter: 'blur(30px)',
              opacity: 0.9,
              willChange: 'transform, opacity'
            }}
          />
        );
      })}

      {/* Reduced overlay for better visibility */}
      <div
        className="absolute inset-0 bg-white/5 dark:bg-black/5 backdrop-blur-sm transition-opacity duration-1000"
        style={{
          opacity: 0.2 - (scrollProgress * 0.1)
        }}
      />
    </div>
  );
}