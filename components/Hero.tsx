import React from 'react';
import { Button } from './Button';
import { ArrowRight, Lock } from 'lucide-react';

interface HeroProps {
  onOpenWaitlist: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenWaitlist }) => {
  return (
    <section id="hero" className="pt-32 pb-20 md:pt-40 md:pb-32 px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center text-center relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-stnd-accent/5 rounded-full blur-3xl -z-10"></div>

      <div className="inline-flex items-center space-x-2 bg-stnd-surface px-4 py-1.5 rounded-full mb-8 animate-fade-in-up">
        <span className="w-2 h-2 rounded-full bg-stnd-accent animate-pulse"></span>
        <span className="text-xs md:text-sm font-semibold tracking-wide uppercase text-stnd-text">Launching Soon</span>
      </div>

      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-stnd-text leading-[1.1] mb-6 max-w-4xl mx-auto tracking-tight">
        Authorized branded <br className="hidden md:block"/> surplus, done right.
      </h1>

      <p className="text-lg md:text-xl text-stnd-text/80 max-w-2xl mx-auto mb-12 leading-relaxed">
        STND works directly with fashion brands and their factories to release genuine surplus inventory—only after the brands approve. You get real branded pieces, at honest prices, without grey-market risk.
      </p>

      <div className="flex flex-col items-center space-y-4">
        <Button 
          onClick={onOpenWaitlist} 
          className="group px-8 py-4 text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1"
        >
          Join the waitlist
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>
        
        <div className="text-center space-y-2">
          <p className="text-sm text-stnd-text/60">
            Join now for an exclusive launch-day discount coupon.
          </p>
          <div className="flex items-center justify-center text-xs text-stnd-muted gap-1">
            <Lock size={10} />
            <span>No spam, ever. Just launch updates.</span>
          </div>
        </div>
      </div>
    </section>
  );
};