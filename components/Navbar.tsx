import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';

interface NavbarProps {
  onOpenWaitlist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenWaitlist }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'How it works', id: 'how-it-works' },
    { name: 'Why surplus', id: 'why-surplus' },
    { name: 'FAQs', id: 'faq' },
    { name: 'Contact', id: 'footer' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-stnd-bg/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => scrollToSection('hero')} 
          className="cursor-pointer text-2xl font-bold tracking-tight text-stnd-text"
        >
          STND
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              className="text-sm font-medium text-stnd-text hover:text-stnd-accent transition-colors"
            >
              {link.name}
            </button>
          ))}
          <Button 
            variant="primary" 
            className="px-5 py-2.5 text-sm"
            onClick={onOpenWaitlist}
          >
            Join the waitlist
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-stnd-text focus:outline-none">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-stnd-bg shadow-lg p-6 md:hidden flex flex-col space-y-4 border-t border-stnd-border">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              className="text-left text-base font-medium text-stnd-text py-2"
            >
              {link.name}
            </button>
          ))}
          <Button 
            variant="primary" 
            fullWidth
            onClick={onOpenWaitlist}
          >
            Join the waitlist
          </Button>
        </div>
      )}
    </nav>
  );
};