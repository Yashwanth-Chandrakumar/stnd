import React from 'react';

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  dark?: boolean;
}

export const Section: React.FC<SectionProps> = ({ id, className = '', children, dark = false }) => {
  return (
    <section 
      id={id} 
      className={`py-20 md:py-28 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto ${dark ? 'bg-stnd-surface rounded-3xl my-8 mx-4 md:mx-auto' : ''} ${className}`}
    >
      {children}
    </section>
  );
};