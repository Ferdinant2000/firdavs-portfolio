import { Search, Lightbulb, Settings, Rocket } from 'lucide-react';
import { Reveal } from '../useRevealAnimation';

export function Workflow() {
  const steps = [
    {
      icon: <Search className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: 'Research',
      description: 'Understanding the problem, analyzing user needs, and exploring design patterns and solutions.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: 'Prototype',
      description: 'Creating wireframes and interactive prototypes in Figma to visualize the concept.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Settings className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: 'Setup & Structure',
      description: 'Setting up the project structure, configuring tools, and organizing the codebase.',
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: <Rocket className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: 'Deploy',
      description: 'Version control with GitHub and deployment to Vercel for live testing and feedback.',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section className="w-full flex flex-col justify-center py-8 px-4">
      <div className="max-w-5xl mx-auto w-full">
        {/* Header */}
        <Reveal delay={0}>
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              My Process
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm">
              From concept to deployment, here's how I approach every project with creativity and precision.
            </p>
          </div>
        </Reveal>

        {/* Steps Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={200 + index * 150}>
              <div className="glass rounded-xl p-3 sm:p-4 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300">
              {/* Background gradient effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              {/* Step number */}
              <div className="absolute top-2 right-2 text-xs text-muted-foreground font-mono">
                0{index + 1}
              </div>
              
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-r ${step.color} text-white mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300`}>
                {step.icon}
              </div>
              
              {/* Content */}
              <h3 className="text-sm sm:text-base mb-1 sm:mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Tools & Platforms */}
        <Reveal delay={800}>
          <div className="glass rounded-xl p-3 sm:p-4 text-center">
            <h3 className="text-sm sm:text-base mb-3">Tools & Platforms</h3>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-4 text-muted-foreground">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                <span className="text-xs">Figma for Design</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                <span className="text-xs">Hero UI Components</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                <span className="text-xs">GitHub for Version Control</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                <span className="text-xs">Vercel for Deployment</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}