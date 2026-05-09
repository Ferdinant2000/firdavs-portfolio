import { ThemeProvider } from './components/ThemeProvider';
import { Header } from './components/Header';
import { Hero } from './components/hero/Hero';
import { Projects } from './components/projects/Projects';
import { Skills } from './components/skills/Skills';
import { Workflow } from './components/workflow/Workflow';
import { Contact } from './components/contact/Contact';
import { AnimatedBackground } from './components/background/AnimatedBackground';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20 transition-colors duration-500 relative">
        <AnimatedBackground className="fixed inset-0 z-0" />
        <Header />
        
        <main className="relative z-10">
          <section id="hero" className="scroll-snap-section h-screen flex items-center">
            <Hero />
          </section>
          <section id="projects" className="scroll-snap-section h-screen flex items-center">
            <Projects />
          </section>
          <section id="skills" className="scroll-snap-section h-screen flex items-center">
            <Skills />
          </section>
          <section id="workflow" className="scroll-snap-section h-screen flex items-center">
            <Workflow />
          </section>
          <section id="contact" className="scroll-snap-section h-screen flex items-center">
            <Contact />
          </section>
        </main>
      </div>
    </ThemeProvider>
  );
}