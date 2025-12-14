import React from 'react';
import { Section } from './Section';
import { FileSignature, Truck, Ruler, Sparkles } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <FileSignature size={32} />,
      title: "Brands approve surplus",
      desc: "STND signs agreements with brands to handle specific surplus stock under their strict rules."
    },
    {
      icon: <Truck size={32} />,
      title: "Factories release stock",
      desc: "Approved pieces move from authorized factories to STND’s storage with full documentation."
    },
    {
      icon: <Ruler size={32} />,
      title: "We check quality",
      desc: "We check labels, compliance, and quality, adding all necessary declarations and size charts."
    },
    {
      icon: <Sparkles size={32} />,
      title: "You shop drops",
      desc: "Once authorized, styles appear on STND in small, time-boxed drops at honest prices."
    }
  ];

  return (
    <Section id="how-it-works">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-stnd-text">How STND works</h2>
        <p className="text-lg text-stnd-text/60 max-w-2xl mx-auto">
          A transparent pipeline from the factory to you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {/* Connecting line for desktop */}
        <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-stnd-border -z-10"></div>

        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center text-center group">
            <div className="w-24 h-24 rounded-full bg-white border-4 border-stnd-surface flex items-center justify-center text-stnd-accent mb-6 group-hover:border-stnd-accent/30 transition-colors duration-300 relative z-10">
              {step.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-stnd-text">{step.title}</h3>
            <p className="text-stnd-text/70 text-sm leading-relaxed px-2">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};