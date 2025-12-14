import React, { useState } from 'react';
import { Section } from './Section';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqData = [
  {
    question: "How are your prices so low?",
    answer: "Because STND sources directly from factories and brands’ authorized surplus, we cut out multiple middle layers (distributors, retailers). This helps brands recover value on excess stock, allowing us to pass significant savings on to you without compromising authenticity."
  },
  {
    question: "Are the clothes really branded and original?",
    answer: "Yes. STND only sells surplus stock that is officially authorized by brands, with regular communication and documentation. We do not sell first copies, replicas, or counterfeits."
  },
  {
    question: "What is your refund policy?",
    answer: "Your confidence matters more than our margin. STND accepts returns if the product was delivered damaged or torn, or even if the fit or color doesn't work for you. Full details will be available on product pages at launch."
  },
  {
    question: "How often do you launch new styles?",
    answer: "Initially, we will have monthly drops with limited quantities. As demand grows, we will increase frequency. We highly recommend joining the waitlist to get early access to these drops."
  },
  {
    question: "Why do brands have surplus stock?",
    answer: "Surplus inventory happens for many reasons: cancelled orders, overproduction to meet minimum factory requirements, or late shipments. This is brand-new, high-quality stock that simply didn't make it to a retail shelf in time."
  },
  {
    question: "How do I contact support?",
    answer: "You can reach us at info@stnd.in for any questions about orders, refunds, sizing, or brand authenticity. Phone support in multiple Indian languages is planned for post-launch."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section id="faq">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-stnd-text">Frequently Asked Questions</h2>
      <div className="max-w-3xl mx-auto space-y-4">
        {faqData.map((item, index) => (
          <div key={index} className="border border-stnd-border rounded-xl overflow-hidden bg-white">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex items-center justify-between p-6 text-left focus:outline-none hover:bg-stnd-surface/50 transition-colors"
            >
              <span className="font-semibold text-lg text-stnd-text pr-4">{item.question}</span>
              {openIndex === index ? (
                <ChevronUp className="text-stnd-accent shrink-0" />
              ) : (
                <ChevronDown className="text-stnd-muted shrink-0" />
              )}
            </button>
            <div
              className={`transition-all duration-300 ease-in-out ${
                openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="p-6 pt-0 text-stnd-text/70 leading-relaxed border-t border-transparent">
                {item.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};