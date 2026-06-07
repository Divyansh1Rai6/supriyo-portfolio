import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Moon, Sun, Menu, X, FileDown } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from './ui/button';
import { personalInfo } from '../../lib/supriyo-data';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/', hash: '' },
    { name: 'About', href: '/', hash: '#about' },
    { name: 'Services', href: '/', hash: '#services' },
    { name: 'Projects', href: '/', hash: '#projects' },
    { name: 'Blog', href: '/blog', hash: '' },
    { name: 'Contact', href: '/', hash: '#contact' },
  ];

  const handleNavClick = (href: string, hash: string) => {
    setIsMobileMenuOpen(false);
    if (hash && location.pathname === '/') {
      setTimeout(() => {
        const element = document.querySelector(hash);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-lg border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-[#1a237e] to-[#ff8f00] flex items-center justify-center">
              <span className="text-white font-bold text-lg md:text-xl">SG</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-base md:text-lg">{personalInfo.name}</div>
              <div className="text-xs text-muted-foreground">{personalInfo.title}</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => handleNavClick(link.href, link.hash)}
                className="text-sm font-medium text-foreground/80 hover:text-[#ff8f00] transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ff8f00] transition-all group-hover:w-full" />
              </Link>
            ))}
            <a
              href={personalInfo.resumeUrl}
              download
              className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-[#ff8f00] transition-colors"
            >
              <FileDown className="w-4 h-4" />
              Resume
            </a>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-full"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-full"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-full"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background/98 backdrop-blur-md border-b border-border"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => handleNavClick(link.href, link.hash)}
                  className="text-sm font-medium text-foreground/80 hover:text-[#ff8f00] transition-colors py-2"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={personalInfo.resumeUrl}
                download
                className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-[#ff8f00] transition-colors py-2"
              >
                <FileDown className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
