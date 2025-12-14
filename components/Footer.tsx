import React from 'react';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

interface FooterProps {
  onOpenWaitlist: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWaitlist }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" className="bg-stnd-bg border-t border-stnd-border pt-16 pb-8">
      {/* Final CTA */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 text-center">
        <h3 className="text-2xl md:text-3xl font-bold mb-6 text-stnd-text">Be the first to shop authorized surplus.</h3>
        <button 
          onClick={onOpenWaitlist}
          className="inline-flex items-center justify-center px-8 py-4 bg-stnd-text text-white rounded-xl font-medium hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          Join the waitlist
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="text-2xl font-bold tracking-tight text-stnd-text mb-4">STND</div>
          <p className="text-sm text-stnd-text/60">
            The new standard for authorized surplus fashion.
          </p>
        </div>

        <div className="col-span-1 md:col-span-2 grid grid-cols-2 gap-8">
          <div>
            <h4 className="font-semibold mb-4 text-stnd-text">Explore</h4>
            <ul className="space-y-3 text-sm text-stnd-text/70">
              <li><button onClick={() => scrollToSection('about')} className="hover:text-stnd-accent">About</button></li>
              <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-stnd-accent">How it works</button></li>
              <li><button onClick={() => scrollToSection('why-surplus')} className="hover:text-stnd-accent">Why Surplus</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-stnd-text">Support</h4>
            <ul className="space-y-3 text-sm text-stnd-text/70">
              <li><button onClick={() => scrollToSection('faq')} className="hover:text-stnd-accent">FAQs</button></li>
              <li>
                <a href="mailto:info@stnd.in" className="flex flex-col group">
                  <span className="font-medium text-stnd-text group-hover:text-stnd-accent transition-colors">Email Us</span>
                  <span className="text-stnd-muted text-xs group-hover:text-stnd-accent/80 transition-colors">info@stnd.in</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="col-span-1">
          <h4 className="font-semibold mb-4 text-stnd-text">Follow Us</h4>
          <div className="flex space-x-4">
            <div className="w-10 h-10 rounded-full bg-stnd-surface flex items-center justify-center text-stnd-text hover:bg-stnd-accent hover:text-white transition-colors cursor-pointer">
              <Instagram size={20} />
            </div>
            <div className="w-10 h-10 rounded-full bg-stnd-surface flex items-center justify-center text-stnd-text hover:bg-stnd-accent hover:text-white transition-colors cursor-pointer">
              <Linkedin size={20} />
            </div>
            <div className="w-10 h-10 rounded-full bg-stnd-surface flex items-center justify-center text-stnd-text hover:bg-stnd-accent hover:text-white transition-colors cursor-pointer">
              <Twitter size={20} />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-stnd-border flex flex-col md:flex-row justify-between items-center text-xs text-stnd-text/40">
        <p>© STND. All rights reserved.</p>
        <p className="mt-2 md:mt-0">STND works only with brand-authorized surplus. We do not sell first copies or counterfeit products.</p>
      </div>
    </footer>
  );
};