import React from 'react';
import { Section } from './Section';
import { ShieldCheck, Factory, FileCheck, ShoppingBag } from 'lucide-react';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-stnd-accent" />,
      title: "Brand-authorized only",
      desc: "We don't touch it unless the brand says yes."
    },
    {
      icon: <Factory className="w-6 h-6 text-stnd-accent" />,
      title: "Verified factories",
      desc: "Sourced directly from approved manufacturing partners."
    },
    {
      icon: <FileCheck className="w-6 h-6 text-stnd-accent" />,
      title: "Compliance-first",
      desc: "Strict adherence to labeling laws and brand guidelines."
    },
    {
      icon: <ShoppingBag className="w-6 h-6 text-stnd-accent" />,
      title: "Curated drops",
      desc: "Limited quantities, released in time-boxed events."
    }
  ];

  return (
    <Section id="about" dark className="relative overflow-hidden">
        {/* Decorative Blob */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-stnd-accent/5 rounded-bl-full -z-0"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-stnd-text">What is STND?</h2>
                <div className="space-y-6 text-lg text-stnd-text/80 leading-relaxed">
                    <p>
                        STND partners directly with major fashion brands to get explicit permission to handle their surplus inventory. We are the bridge between the factory floor and your wardrobe.
                    </p>
                    <p>
                        We coordinate with vetted manufacturers to hold authorized surplus in our secure storage. We wait until the brand officially releases these styles for off-price sale, ensuring no market conflict.
                    </p>
                    <p>
                        Only then does STND list and sell these pieces. Every item is inspected, compliant, and backed by the brand's authority. We are building a new standard for surplus: transparent, authorized, and ethical.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pillars.map((pillar, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-stnd-border/50 hover:shadow-md transition-shadow">
                        <div className="bg-stnd-surface w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                            {pillar.icon}
                        </div>
                        <h3 className="font-bold text-stnd-text mb-2">{pillar.title}</h3>
                        <p className="text-sm text-stnd-text/70">{pillar.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    </Section>
  );
};