import { Github, Mail, MessageCircle, ExternalLink, Heart } from 'lucide-react';
import { Button } from '../ui/button';
import { Reveal } from '../useRevealAnimation';

export function Contact() {
  const contacts = [
    {
      icon: <Github className="w-4 h-4 sm:w-5 sm:h-5" />,
      label: 'GitHub',
      value: '@Ferdinant',
      href: 'https://github.com',
      isSpecial: true
    },
    {
      icon: <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />,
      label: 'Vercel',
      value: 'Projects & Demos',
      href: 'https://vercel.com',
      isSpecial: true
    },
    {
      icon: <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />,
      label: 'Telegram',
      value: '@ferdinant',
      href: 'https://t.me/ferdinant',
      color: 'hover:text-blue-500'
    },
    {
      icon: <Mail className="w-4 h-4 sm:w-5 sm:h-5" />,
      label: 'Email',
      value: 'hello@ferdinant.dev',
      href: 'mailto:hello@ferdinant.dev',
      color: 'hover:text-red-500'
    }
  ];

  return (
    <section className="w-full flex flex-col justify-center py-8 px-4">
      <div className="max-w-4xl mx-auto w-full">
        {/* Header */}
        <Reveal delay={0}>
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl mb-3 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Let's Connect
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm">
              Ready to bring your ideas to life? Let's collaborate and create something amazing together.
            </p>
          </div>
        </Reveal>

        {/* Contact Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
          {contacts.map((contact, index) => (
            <Reveal key={contact.label} delay={200 + index * 100}>
              <a
                href={contact.href}
                className={`glass rounded-xl p-3 sm:p-4 block group transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] ${
                  contact.isSpecial 
                    ? '' 
                    : contact.color || ''
                }`}
              >
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
                  <div className="glass rounded-lg p-1.5 sm:p-2">
                    {contact.icon}
                  </div>
                  <div className="text-center sm:text-left">
                    <h3 className="text-xs sm:text-sm mb-0.5 transition-all duration-200">{contact.label}</h3>
                    <p className="text-xs text-muted-foreground group-hover:text-current transition-all duration-200 line-clamp-1">
                      {contact.value}
                    </p>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Availability Card */}
        <Reveal delay={600}>
          <div className="glass rounded-xl p-4 sm:p-6 text-center">
            <h3 className="text-base sm:text-lg mb-3">Available for Projects</h3>
            <p className="text-muted-foreground mb-4 max-w-lg mx-auto text-sm">
              Currently open to freelance opportunities, collaborations, and full-time positions in frontend development and web design.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
              <Button 
                size="default" 
                className="glass rounded-xl hover:scale-105 transition-transform bg-primary/20 hover:bg-primary/30 text-primary border-primary/30 hover:border-primary/50 w-full sm:w-auto"
                onClick={() => window.location.href = 'mailto:hello@ferdinant.dev'}
              >
                <Mail className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                Start a conversation
              </Button>
              <Button 
                variant="outline" 
                size="default" 
                className="glass rounded-xl hover:scale-105 transition-transform border-primary/30 hover:border-primary/50 text-primary hover:bg-primary/10 w-full sm:w-auto"
                onClick={() => window.open('https://github.com', '_blank')}
              >
                <Github className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                View repositories
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Footer */}
        <Reveal delay={800}>
          <footer className="mt-6 sm:mt-8 text-center">
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <span>Crafted with</span>
              <Heart className="w-3 h-3 text-red-500 animate-pulse" fill="currentColor" />
              <span>by Ferdinant • 2025</span>
            </div>
          </footer>
        </Reveal>
      </div>
    </section>
  );
}