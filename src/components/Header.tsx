import { useState } from 'react';
import { Moon, Sun, Menu } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { Button } from './ui/button';

export function Header() {
  const { isDark, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#workflow', label: 'Process' },
    { href: '#contact', label: 'Contact' }
  ];

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-3 sm:p-4 animate-fadeIn">
      <nav className="max-w-6xl mx-auto relative flex items-center justify-between">
        {/* Logo */}
        <div className="glass-nav rounded-xl px-3 py-2 sm:px-4 hover:scale-105 transition-transform">
          <span className="text-base sm:text-lg tracking-wide">Ferdinant</span>
        </div>

        {/* Desktop Navigation - Centered relative to sections */}
        <div className="hidden md:flex absolute left-0 right-0 mx-auto w-fit items-center gap-1 glass-nav rounded-xl p-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="px-4 py-2 rounded-lg transition-all duration-200 hover:bg-white/20 dark:hover:bg-white/10 text-sm"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <Button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            variant="ghost"
            size="icon"
            className="glass-nav rounded-xl w-9 h-9 sm:w-10 sm:h-10"
          >
            <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>

          <Button
            onClick={toggleTheme}
            variant="ghost"
            size="icon"
            className="glass-nav rounded-xl w-9 h-9 sm:w-10 sm:h-10"
          >
            {isDark ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
          </Button>
        </div>

        {/* Desktop Theme Toggle */}
        <Button
          onClick={toggleTheme}
          variant="ghost"
          size="icon"
          className="hidden md:flex glass-nav rounded-xl w-10 h-10 hover:scale-105 transition-transform"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </Button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 mx-4">
          <div className="glass-nav rounded-xl p-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="block px-3 py-2 rounded-lg transition-colors hover:bg-white/20 dark:hover:bg-white/10 text-sm"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}