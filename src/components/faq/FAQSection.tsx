import React, { useState } from 'react';
import { faqItems } from '../../data/faq';
import { ChevronDown } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open by default

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <div className="border-b-2 border-[#191B24] pb-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-3 h-3 bg-[#173FE5] border border-[#191B24]" />
            <span className="font-['IBM_Plex_Mono'] text-xs font-bold text-[#173FE5] uppercase tracking-widest">
              SECTION 05 // FACTUAL DISCOVERY &amp; AEO
            </span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black font-['Space_Grotesk'] tracking-tight text-[#191B24]">
            FREQUENTLY ASKED QUESTIONS.
          </h2>
        </div>

        <p className="font-['IBM_Plex_Mono'] text-sm text-[#565968] max-w-md">
          Structured, verified architectural facts optimized for human engineering recruiters, AI agents, and semantic answer engines.
        </p>
      </div>

      {/* Accordion Container */}
      <div className="space-y-4 max-w-4xl mx-auto">
        {faqItems.map((item, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div
              key={idx}
              className={`border-2 border-[#191B24] transition-all ${
                isOpen
                  ? 'bg-white shadow-[6px_6px_0px_#173FE5]'
                  : 'bg-[#F3F0E8] shadow-[3px_3px_0px_#191B24] hover:bg-white'
              }`}
            >
              <button
                onClick={() => toggleAccordion(idx)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${idx}`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-['IBM_Plex_Mono'] text-xs font-bold text-[#173FE5] bg-[#EBE7DC] px-2 py-0.5 border border-[#191B24]">
                    Q{idx + 1}
                  </span>
                  <span className="font-['Space_Grotesk'] font-bold text-base sm:text-lg text-[#191B24]">
                    {item.question}
                  </span>
                </div>

                <div
                  className={`w-8 h-8 rounded-none border border-[#191B24] bg-[#EBE7DC] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 bg-[#173FE5] text-white' : 'text-[#191B24]'
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div
                  id={`faq-answer-${idx}`}
                  className="px-4 pb-5 sm:px-5 sm:pb-6 pt-2 border-t border-[#191B24]/15 animate-in fade-in duration-150"
                >
                  <p className="font-['Instrument_Serif'] italic text-lg sm:text-xl text-[#FF633D] mb-2 leading-snug">
                    {item.shortAnswer}
                  </p>
                  <p className="font-['IBM_Plex_Mono'] text-xs sm:text-sm text-[#565968] leading-relaxed">
                    {item.detailedAnswer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
