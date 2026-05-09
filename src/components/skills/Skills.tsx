import { Code2, Palette, Figma, Zap } from 'lucide-react';
import { Progress } from '../ui/progress';
import { Reveal } from '../useRevealAnimation';

export function Skills() {
  const skillCategories = [
    {
      icon: <Code2 className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: 'Frontend Development',
      skills: [
        { name: 'HTML & CSS', level: 90, experience: '1.5 years' },
        { name: 'JavaScript', level: 85, experience: '1.5 years' },
        { name: 'React', level: 80, experience: '1 year' },
        { name: 'TailwindCSS', level: 95, experience: '1.5 years' }
      ]
    },
    {
      icon: <Palette className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: 'Design Tools',
      skills: [
        { name: 'Figma', level: 90, experience: 'Primary tool' },
        { name: 'Hero UI', level: 85, experience: 'Active use' },
        { name: 'Spline', level: 30, experience: 'Learning' },
        { name: 'UI/UX Design', level: 80, experience: '1.5 years' }
      ]
    }
  ];

  const technologies = [
    'HTML5', 'CSS3', 'JavaScript', 'React', 'TailwindCSS', 
    'Figma', 'Hero UI', 'Git', 'GitHub', 'Vercel'
  ];

  return (
    <section className="w-full flex flex-col justify-center py-8 px-4">
      <div className="max-w-5xl mx-auto w-full">
        {/* Header */}
        <Reveal delay={0}>
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl mb-3 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Skills & Technologies
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm">
              1.5 years of dedicated learning and hands-on practice in frontend development and web design.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Skill Categories */}
          {skillCategories.map((category, categoryIndex) => (
            <Reveal key={category.title} delay={200 + categoryIndex * 150}>
              <div className="glass rounded-xl p-3 sm:p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="glass rounded-lg p-1.5 sm:p-2">
                  {category.icon}
                </div>
                <h3 className="text-sm sm:text-base">{category.title}</h3>
              </div>
              
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <Reveal key={skill.name} delay={400 + categoryIndex * 150 + skillIndex * 100}>
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs sm:text-sm">{skill.name}</span>
                          <span className="text-xs text-muted-foreground hidden sm:inline">{skill.experience}</span>
                        </div>
                        <Progress value={skill.level} className="h-1.5" />
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}

          {/* Tech Stack */}
          <Reveal delay={600}>
            <div className="glass rounded-xl p-3 sm:p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="glass rounded-lg p-1.5 sm:p-2">
                  <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-sm sm:text-base">Tech Stack</h3>
              </div>
              
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {technologies.map((tech, index) => (
                  <Reveal key={tech} delay={700 + index * 50}>
                    <div className="glass rounded-lg px-2 py-1 text-xs cursor-default hover:bg-primary/10 transition-all duration-200 hover:scale-105">
                      {tech}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}