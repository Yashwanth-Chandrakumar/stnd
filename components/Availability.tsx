import React from 'react';
import { Section } from './Section';
import { MapPin } from 'lucide-react';

export const Availability: React.FC = () => {
  return (
    <Section dark className="text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full text-stnd-accent mb-6 shadow-sm">
        <MapPin size={32} />
      </div>
      <h2 className="text-3xl font-bold mb-6 text-stnd-text">Delivering across India.</h2>
      <p className="text-lg text-stnd-text/70 max-w-2xl mx-auto mb-8">
        At launch, STND will ship to all serviceable pincodes across India via trusted logistics partners. Whether you’re in a metro or a smaller city, we want authorized surplus fashion to reach you.
      </p>
      
      <div className="flex flex-wrap justify-center gap-4">
        {['Pan-India Shipping', 'Easy Returns', 'Secure Payments'].map((badge) => (
          <span key={badge} className="px-4 py-2 bg-white border border-stnd-border rounded-full text-sm font-semibold text-stnd-text/80">
            {badge}
          </span>
        ))}
      </div>
    </Section>
  );
};