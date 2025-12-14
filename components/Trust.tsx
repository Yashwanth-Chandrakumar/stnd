import React from 'react';
import { Section } from './Section';
import { CheckCircle2 } from 'lucide-react';

export const Trust: React.FC = () => {
  const trustPoints = [
    "Official brand permissions for every item we sell.",
    "Network of vetted factories and suppliers.",
    "Full compliance with Indian labeling & e-commerce rules.",
    "Customer-first refund and support policies.",
    "No grey-market sourcing, ever."
  ];

  return (
    <Section className="border-t border-stnd-border">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-stnd-text">Why trust STND?</h2>
          <p className="text-lg text-stnd-text/70 mb-6">
            The surplus market in India has been murky for too long. We are building this with both brands and customers in mind to create a safe, clean ecosystem.
          </p>
          <div className="h-1 w-20 bg-stnd-accent rounded-full"></div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-stnd-border shadow-sm">
          <ul className="space-y-6">
            {trustPoints.map((point, idx) => (
              <li key={idx} className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-stnd-muted mr-4 shrink-0" />
                <span className="text-stnd-text font-medium">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
};