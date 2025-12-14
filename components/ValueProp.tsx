import React, { useState, useMemo } from 'react';
import { Section } from './Section';
import { Check, Hand } from 'lucide-react';

export const ValueProp: React.FC = () => {
  const [sliderValue, setSliderValue] = useState(100);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Price calculation
  const minPrice = 400;
  const maxPrice = 4999;
  const currentPrice = Math.round(minPrice + ((maxPrice - minPrice) * (sliderValue / 100)));

  // Phase logic
  const getPhase = (val: number) => {
    if (val < 30) return { label: "Factory Cost", desc: "Material + Labor", color: "text-white/60" };
    if (val < 65) return { label: "Brand Markup", desc: "Marketing + Ops", color: "text-stnd-accent" };
    return { label: "Retail Markup", desc: "Mall Rents + Profit", color: "text-white" };
  };

  const phase = getPhase(sliderValue);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderValue(parseInt(e.target.value));
    if (!hasInteracted) setHasInteracted(true);
  };

  // Generate cash bills with static random properties
  const bills = useMemo(() => {
    return Array.from({ length: 45 }).map((_, i) => ({
      rotation: Math.random() * 4 - 2, // Very subtle rotation for a neat stack
      x: Math.random() * 6 - 3,        // Tight X scatter
      // Varying shades of green/teal for depth
      color: i % 2 === 0 ? 'bg-[#10B981]' : 'bg-[#059669]',
      borderColor: 'border-emerald-800/20',
    }));
  }, []);

  // Calculate active bills based on slider
  const activeBills = Math.max(1, Math.ceil((sliderValue / 100) * bills.length));

  return (
    <Section id="why-surplus" className="bg-stnd-text text-stnd-bg rounded-none md:rounded-3xl my-0 md:my-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Interactive Visualizer Container */}
        <div className="order-2 lg:order-1 relative bg-[#222] p-8 rounded-3xl border border-white/5 shadow-2xl overflow-visible min-h-[640px] flex flex-col justify-between">
           
           {/* Header Info */}
           <div className="relative z-10 flex justify-between items-start mb-4">
              <div>
                 <h3 className="text-white text-xl font-bold">Cost Breakdown</h3>
                 <p className="text-white/40 text-xs md:text-sm mt-1">See how retail prices pile up</p>
              </div>
              <div className="text-right">
                 <div className="text-4xl font-bold text-white tracking-tighter">₹{currentPrice.toLocaleString()}</div>
                 <div className={`text-xs font-bold uppercase tracking-widest mt-1 transition-colors duration-300 ${phase.color}`}>{phase.label}</div>
              </div>
           </div>

           {/* Wallet Visual Area */}
           <div className="flex-1 relative flex items-center justify-center py-6 perspective-[1200px]">
              
              {/* Wallet Group */}
              <div className="relative w-72 h-64 transition-transform duration-500 hover:scale-105 group mt-4">
                 
                 {/* Wallet Back Panel (Leather Look) */}
                 <div className="absolute inset-0 rounded-3xl shadow-2xl transform rotate-x-10 origin-bottom transition-transform duration-500"
                      style={{
                        background: 'linear-gradient(145deg, #5D4037, #3E2723)',
                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.6)'
                      }}>
                    {/* Noise texture for leather effect */}
                    <div className="absolute inset-0 rounded-3xl opacity-30 mix-blend-overlay" 
                         style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
                    {/* Stitching */}
                    <div className="absolute inset-3 border-2 border-dashed border-[#8D6E63]/30 rounded-2xl"></div>
                 </div>

                 {/* Wallet Inner Pocket (The dark void) */}
                 <div className="absolute inset-x-5 top-5 bottom-8 bg-[#1a120b] rounded-xl shadow-[inset_0_15px_40px_rgba(0,0,0,1)] overflow-hidden z-0 border-t border-white/5">
                    
                    {/* The Cash Stack */}
                    <div className="absolute bottom-0 left-0 right-0 top-0 flex items-end justify-center pb-2">
                       <div className="relative w-full h-full flex items-end justify-center">
                         {bills.map((bill, i) => {
                            const isActive = i < activeBills;
                            
                            // Stacking calculation
                            // Reduced stackHeight to 1.4 to ensure it fits perfectly inside
                            const stackHeight = 1.4; 
                            const visibleOffset = i * stackHeight;
                            
                            // Start from deep inside (200px down) and slide up to position
                            const translateY = isActive ? -visibleOffset : 150; 
                            
                            return (
                               <div 
                                  key={i}
                                  className={`absolute w-40 h-20 rounded-md shadow-lg border-t border-white/10 transition-all duration-500 cubic-bezier(0.2, 0.8, 0.2, 1) ${bill.color}`}
                                  style={{
                                     bottom: '10px', // Base position inside pocket
                                     transform: `
                                        translateY(${translateY}px) 
                                        translateX(${bill.x}px) 
                                        rotate(${bill.rotation}deg)
                                     `,
                                     zIndex: i,
                                     opacity: isActive ? 1 : 0,
                                  }}
                               >
                                  {/* Bill Design with Rupee Symbols */}
                                  <div className="absolute inset-2 border border-black/10 rounded flex items-center justify-center">
                                     {/* Center Circle with Rupee */}
                                     <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center border border-white/10">
                                       <span className="text-white/50 font-sans text-xl font-bold">₹</span>
                                     </div>
                                  </div>
                                  
                                  {/* Corner Rupees */}
                                  <div className="absolute top-1.5 right-2.5 text-[10px] font-bold text-black/20">₹</div>
                                  <div className="absolute bottom-1.5 left-2.5 text-[10px] font-bold text-black/20">₹</div>
                               </div>
                            );
                         })}
                       </div>
                    </div>
                 </div>
                 
                 {/* Wallet Front Pocket Lip */}
                 <div className="absolute bottom-0 inset-x-0 h-24 rounded-b-3xl rounded-t-xl z-20 shadow-[0_-5px_15px_rgba(0,0,0,0.3)]"
                      style={{
                        background: 'linear-gradient(165deg, #6D4C41, #4E342E)',
                      }}>
                     <div className="absolute inset-0 rounded-b-3xl rounded-t-xl opacity-30 mix-blend-overlay" 
                          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
                     <div className="absolute inset-x-3 bottom-3 top-2 border-b-2 border-l-2 border-r-2 border-dashed border-[#A1887F]/30 rounded-b-2xl"></div>
                 </div>

              </div>
           </div>

           {/* Controls */}
           <div className="mt-2 relative z-30 px-2">
              {/* Tooltip */}
              {!hasInteracted && (
                <div 
                   className="absolute -top-10 flex flex-col items-center animate-bounce pointer-events-none transition-all duration-75 ease-out"
                   style={{ 
                     left: `calc(${sliderValue}% - 90px)`, 
                     transform: 'translateX(-50%)', // Centers toolip over the percentage point
                     zIndex: 9999
                   }}
                >
                   <div className="bg-stnd-accent text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap">
                      <Hand size={12} className="shrink-0" />
                      <span>Drag to view end cost</span>
                   </div>
                   <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-stnd-accent"></div>
                </div>
              )}

              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sliderValue} 
                onChange={handleSliderChange}
                className="w-full h-3 bg-white/10 rounded-full appearance-none cursor-pointer accent-stnd-accent hover:accent-stnd-accentHover focus:outline-none focus:ring-2 focus:ring-stnd-accent/50"
              />
              
              <div className="flex justify-between items-center text-xs text-white/30 mt-3 font-medium uppercase tracking-wider">
                 <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-white/40"></span> Factory</span>
                 <span className="flex items-center gap-1">Retail <span className="w-2 h-2 rounded-full bg-white"></span></span>
              </div>
           </div>
           
           {/* Highlighted STND Price Comparison */}
           <div className="mt-8 bg-gradient-to-r from-stnd-accent/20 to-transparent border border-stnd-accent/30 rounded-2xl p-5 flex items-center justify-between relative overflow-hidden group">
             <div className="absolute inset-0 bg-stnd-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div className="relative z-10">
               <div className="flex items-center gap-2 mb-1">
                 <span className="text-stnd-accent font-bold text-sm tracking-wide">STND PRICE</span>
                 <span className="bg-stnd-accent text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">SAVE 80%</span>
               </div>
               <div className="text-[10px] text-white/60 font-medium">Factory Cost + Small Fee</div>
               <div className="text-[9px] text-white/30 mt-0.5">*Actual saved amount might differ</div>
             </div>
             <div className="relative z-10 text-4xl font-bold text-white tracking-tight">
               ₹999
             </div>
           </div>

        </div>

        {/* Text Section - Unchanged */}
        <div className="order-1 lg:order-2">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Why our prices are lower.</h2>
          
          <div className="space-y-6 text-lg text-white/80 leading-relaxed mb-8">
            <p>
              Brands and factories always have surplus stock due to overproduction, cancelled orders, or season changes. Usually, this stock sits in warehouses or gets destroyed.
            </p>
            <p>
              STND sources directly from the factory under brand authority. By skipping importers, distributors, and high-street retail markups, we help brands recover value while giving you access to the same quality.
            </p>
          </div>

          <ul className="space-y-4">
            {[
              "Real branded pieces at 30–60% lower prices.",
              "No first copies or fakes—just brand-approved surplus.",
              "Honest sourcing directly from authorized factories.",
              "Every item backed by a clear refund policy."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start">
                <div className="mt-1 w-5 h-5 rounded-full bg-stnd-accent flex items-center justify-center shrink-0 mr-3">
                  <Check size={12} className="text-white" />
                </div>
                <span className="text-white/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
};