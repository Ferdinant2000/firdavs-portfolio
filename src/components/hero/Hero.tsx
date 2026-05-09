import { Github, Mail } from 'lucide-react';
import { Button } from '../ui/button';
import { Reveal } from '../useRevealAnimation';

export function Hero() {
  const roles = ['Web Designer', 'Frontend Developer', 'UI/UX Designer', 'Vibe Coder'];

  return (
    <section className="w-full flex items-center justify-center px-4 relative">
      {/* Simplified background lighting */}
      <div className="absolute inset-0 pointer-events-none opacity-40 sm:opacity-60">
        <div className="absolute top-1/4 left-1/3 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-blue-400/30 dark:bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute top-2/3 right-1/3 w-40 h-40 sm:w-60 sm:h-60 lg:w-80 lg:h-80 bg-purple-400/30 dark:bg-purple-600/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <Reveal delay={0}>
          <div className="mb-4 sm:mb-6">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl mb-2 sm:mb-3 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
              Firdavs
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground tracking-wide">
              aka <span className="text-primary">Ferdinant</span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="mb-4 sm:mb-6">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-3 sm:mb-4">
              {roles.map((role, index) => (
                <Reveal key={role} delay={500 + index * 100}>
                  <span className="glass rounded-full px-2 py-1 sm:px-3 sm:py-1.5 text-xs tracking-wide">
                    {role}
                  </span>
                </Reveal>
              ))}
            </div>

            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed px-4">
              «Turning ideas into interactive experiences with a creative vibe.»
            </p>
          </div>
        </Reveal>

        <Reveal delay={800}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 px-4">
            <Button
              size="default"
              className="glass rounded-xl hover:scale-105 transition-transform bg-primary/20 hover:bg-primary/30 text-primary border-primary/30 hover:border-primary/50 w-full sm:w-auto"
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            >
              <Mail className="w-4 h-4 mr-2" />
              Get in touch
            </Button>
            <Button
              variant="outline"
              size="default"
              className="glass rounded-xl hover:scale-105 transition-transform border-primary/30 hover:border-primary/50 text-primary hover:bg-primary/10 w-full sm:w-auto"
              onClick={() => {
                const element = document.querySelector('#projects');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            >
              <Github className="w-4 h-4 mr-2" />
              View work
            </Button>
          </div>
        </Reveal>

        <Reveal delay={1200}>
          <div className="mt-8 sm:mt-12 pb-8 hidden sm:block">
            <div className="text-muted-foreground animate-bounce">
              <div className="w-0.5 h-6 bg-current mx-auto mb-2" />
              <p className="text-xs">Scroll to explore</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}