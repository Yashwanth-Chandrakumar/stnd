import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { HowItWorks } from './components/HowItWorks';
import { ValueProp } from './components/ValueProp';
import { Trust } from './components/Trust';
import { Availability } from './components/Availability';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { WaitlistModal } from './components/WaitlistModal';

const App: React.FC = () => {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  const openWaitlist = () => setIsWaitlistOpen(true);
  const closeWaitlist = () => setIsWaitlistOpen(false);

  return (
    <div className="min-h-screen bg-stnd-bg text-stnd-text font-sans antialiased selection:bg-stnd-accent selection:text-white">
      <Navbar onOpenWaitlist={openWaitlist} />
      <main>
        <Hero onOpenWaitlist={openWaitlist} />
        <About />
        <HowItWorks />
        <ValueProp />
        <Trust />
        <Availability />
        <FAQ />
      </main>
      <Footer onOpenWaitlist={openWaitlist} />
      
      <WaitlistModal isOpen={isWaitlistOpen} onClose={closeWaitlist} />
    </div>
  );
};

export default App;