import { ExternalLink, Star } from 'lucide-react';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Reveal } from '../useRevealAnimation';
import { cn } from '../../lib/utils';
// Import separated logic
import { useProjectsCarousel } from '../../hooks/useProjectsCarousel';

// Move data outside component to avoid recreation on every render
const PROJECT_DATA = [
  {
    id: 1,
    title: 'Hero UI Project',
    description: 'Modern UI components built with React and TailwindCSS using Hero UI library',
    url: 'project-with-hero-ui.vercel.app',
    image: 'https://images.unsplash.com/photo-1503252947848-7338d3f92f31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2plY3QlMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzU3OTM4MjkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['React', 'Hero UI', 'TailwindCSS']
  },
  {
    id: 2,
    title: 'Ridesain',
    description: 'Ride-sharing application design with clean UI/UX and interactive elements',
    url: 'ridesain',
    image: 'https://images.unsplash.com/photo-1757310998437-b2e8a7bd2e97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2Rlcm4lMjB1aSUyMGRlc2lnbiUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTc5MTExMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['UI/UX', 'Mobile Design', 'Figma']
  },
  {
    id: 3,
    title: 'Input Animation',
    description: 'Creative input field animations and micro-interactions using JavaScript',
    url: 'input-animation',
    image: 'https://images.unsplash.com/photo-1568716353609-12ddc5c67f04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxqYXZhc2NyaXB0JTIwY29kZSUyMGFuaW1hdGlvbnxlbnwxfHx8fDE3NTc5NTI1NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['JavaScript', 'CSS Animations', 'Interactive']
  },
  {
    id: 4,
    title: 'Product Page Design',
    description: 'E-commerce product page with modern layout and smooth user experience',
    url: 'product-page-design',
    image: 'https://images.unsplash.com/photo-1540557898247-000b9deda196?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxwcm9kdWN0JTIwbGFuZGluZyUyMHBhZ2UlMjBkZXNpZ258ZW58MXx8fHwxNzU3OTUyNTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['E-commerce', 'Product Design', 'UX']
  },
  {
    id: 5,
    title: 'Firebase Project',
    description: 'Full-stack application with Firebase backend, real-time features and authentication',
    url: 'firebase-project',
    image: 'https://images.unsplash.com/photo-1650951472998-4abf9d05f0c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlYmFzZSUyMGJhY2tlbmQlMjBjb2Rpbmd8ZW58MXx8fHwxNzU3OTUyNTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Firebase', 'Full Stack', 'Real-time'],
    isKey: true
  },
  {
    id: 6,
    title: 'React Todo App',
    description: 'Interactive task management application with clean interface and local storage',
    url: 'react-todo-list-app-blond.vercel.app',
    image: 'https://images.unsplash.com/photo-1657032633395-1cb34612f86d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0b2RvJTIwbGlzdCUyMGFwcCUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTc5NTM3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['React', 'Local Storage', 'Task Management']
  }
];

export function Projects() {
  const {
    emblaRef,
    selectedIndex,
    scrollPrev,
    scrollNext,
    scrollTo
  } = useProjectsCarousel(PROJECT_DATA);

  return (
    <section className="w-full flex flex-col justify-center py-20 px-0 relative overflow-hidden">
      {" "}
      {/* Increased padding */}
      {/* Background Ambience - Optional, can be adjusted */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="w-full max-w-[1400px] mx-auto z-10 relative">
        {/* Header */}
        <Reveal delay={0}>
          <div className="text-center mb-16 px-4">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-6 bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent font-bold tracking-tight">
              Featured Projects
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Ready to bring your ideas to life? Discover a selection of my latest
              work and creative solutions.
            </p>
          </div>
        </Reveal>

        {/* Carousel Container */}
        <div className="relative px-4 sm:px-12">
          {/* Navigation Buttons (Absolute) */}
          <button
            onClick={scrollPrev}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md border border-white/10 text-white/70 hover:text-white transition-all duration-300 hidden sm:flex items-center justify-center group"
            aria-label="Previous slide"
          >
            <span className="group-hover:-translate-x-0.5 transition-transform text-2xl pb-1">
              ‹
            </span>
          </button>

          <button
            onClick={scrollNext}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md border border-white/10 text-white/70 hover:text-white transition-all duration-300 hidden sm:flex items-center justify-center group"
            aria-label="Next slide"
          >
            <span className="group-hover:translate-x-0.5 transition-transform text-2xl pb-1">
              ›
            </span>
          </button>

          <div className="overflow-hidden py-10" ref={emblaRef}>
            <div className="flex touch-pan-y items-center">
              {PROJECT_DATA.map((project, index) => {
                const isActive = index === selectedIndex;

                return (
                  <div
                    key={project.id}
                    className={cn(
                      "flex-[0_0_85%] sm:flex-[0_0_60%] md:flex-[0_0_45%] lg:flex-[0_0_35%] min-w-0 px-4 transition-all duration-500 ease-out preserve-3d",
                      isActive
                        ? "scale-105 sm:scale-110 opacity-100 z-20"
                        : "scale-90 opacity-40 blur-[2px] z-10 hover:opacity-60 cursor-pointer"
                    )}
                    onClick={() => !isActive && scrollTo(index)}
                  >
                    <div className="h-full group relative">
                      {/* Glass Card */}
                      <div
                        className={cn(
                          "relative overflow-hidden rounded-2xl h-full transition-all duration-500 bg-[#1a1a2e]/60 backdrop-blur-xl border border-white/10 shadow-2xl",
                          isActive
                            ? "ring-1 ring-white/20 shadow-[0_0_30px_-5px_rgba(124,58,237,0.3)] bg-gradient-to-b from-white/5 to-transparent"
                            : "grayscale-[0.5]"
                        )}
                      >
                        {/* Card Glow Effect for Active State */}
                        {isActive && (
                          <div className="absolute -inset-px bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl opacity-50 blur-md pointer-events-none" />
                        )}

                        {/* Image Section */}
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <ImageWithFallback
                            src={project.image}
                            alt={project.title}
                            className={cn(
                              "w-full h-full object-cover transition-transform duration-700",
                              isActive ? "group-hover:scale-110" : "scale-100"
                            )}
                          />

                          {/* Dark Overlay gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a16] via-transparent to-transparent opacity-80" />

                          {/* Key Badge */}
                          {project.isKey && isActive && (
                            <div className="absolute top-3 right-3 z-30">
                              <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 border-0 text-white shadow-lg backdrop-blur-sm">
                                <Star className="w-3 h-3 mr-1 fill-current" />
                                Top Pick
                              </Badge>
                            </div>
                          )}

                          {/* Live Link Button (Only on Active) */}
                          {isActive && (
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                              <a
                                href={`https://${project.url}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium hover:bg-white/20 transition-all transform translate-y-4 group-hover:translate-y-0 flex items-center gap-2"
                              >
                                View Project <ExternalLink className="w-4 h-4" />
                              </a>
                            </div>
                          )}
                        </div>

                        {/* Content Section */}
                        <div className="relative p-5 sm:p-6 text-left">
                          <h3 className={cn(
                            "text-xl sm:text-2xl font-bold mb-2 text-white transition-colors",
                            isActive ? "text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70" : "text-white/70"
                          )}>
                            {project.title}
                          </h3>

                          <p className="text-gray-400 text-sm mb-4 line-clamp-2 h-10 leading-relaxed">
                            {project.description}
                          </p>

                          <div className="flex flex-wrap gap-2 mt-auto">
                            {project.tags.slice(0, 3).map(tag => (
                              <span key={tag} className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-white/5 border border-white/5 text-gray-300">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Custom Pagination (Three Dots Style) */}
        <div className="flex items-center justify-center gap-3 mt-4">
          {/* We show 3 indicators: Prev, Current (Bar), Next. 
                But to match the image precisely with potentially many slides, 
                rendering just 3 static dots might be confusing if there are 6 projects.
                
                The reference image uses a specific style: O --- O
                Let's stick to the full dot list but style the active one as a bar 
                OR follow the prompt's implicit request to replicate the image control exactly.
                
                Given the "Roulette" vibe, let's render a dynamic simplified indicator 
                that represents the focused view.
            */}

          {/* Using mapped dots for all projects as it IS more usable, 
                but styling the active one as a long pill to match the "Featured" look */}
          {PROJECT_DATA.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollTo(idx)}
              className={cn(
                "transition-all duration-500 rounded-full",
                selectedIndex === idx
                  ? "w-16 h-2 md:w-24 md:h-3 bg-gradient-to-r from-cyan-500 to-blue-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                  : "w-2 h-2 md:w-3 md:h-3 bg-white/20 hover:bg-white/40"
              )}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-white/30 font-light tracking-widest uppercase">
            Crafted with <span className="text-red-500 inline-block animate-pulse">❤</span> by Ferdinand - {new Date().getFullYear()}
          </p>
        </div>

      </div>
    </section>
  );
}