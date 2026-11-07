import React, { useState } from 'react';
import { engineeringSteps } from '../../data/approach';
import { CheckCircle2, GitCommit } from 'lucide-react';

export const EngineeringApproach: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const activeStep = engineeringSteps[activeStepIndex];

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="border-b-2 border-[#191B24] pb-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-3 h-3 bg-[#D5F36B] border border-[#191B24]" />
            <span className="font-['IBM_Plex_Mono'] text-xs font-bold text-[#191B24] uppercase tracking-widest">
              SECTION 03 // METHODOLOGY
            </span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black font-['Space_Grotesk'] tracking-tight text-[#191B24]">
            ENGINEERING APPROACH.
          </h2>
        </div>

        <p className="font-['IBM_Plex_Mono'] text-sm text-[#565968] max-w-md">
          A disciplined 5-stage architectural execution cycle guaranteeing boundary clarity, fault tolerance, and zero domain leakage.
        </p>
      </div>

      {/* Progress / Step Chain (Interactive connecting pipeline) */}
      <div className="relative mb-12">
        {/* Background connecting line */}
        <div className="hidden lg:block absolute top-7 left-8 right-8 h-1 bg-[#191B24]/20 -z-0" />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 relative z-10">
          {engineeringSteps.map((step, idx) => {
            const isCurrent = idx === activeStepIndex;

            return (
              <button
                key={step.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`text-left p-4 border-2 transition-all relative ${
                  isCurrent
                    ? 'bg-white border-[#173FE5] shadow-[6px_6px_0px_#173FE5] -translate-y-1'
                    : 'bg-[#F3F0E8] border-[#191B24] hover:bg-[#EBE7DC]'
                }`}
                aria-pressed={isCurrent}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-['Space_Grotesk'] font-black text-xl px-2 py-0.5 border ${
                      isCurrent
                        ? 'bg-[#173FE5] text-white border-[#191B24]'
                        : 'bg-[#191B24] text-[#D5F36B] border-[#191B24]'
                    }`}
                  >
                    {step.step}
                  </span>

                  <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#8E929E]">
                    PHASE {idx + 1}/5
                  </span>
                </div>

                <h3 className="font-['Space_Grotesk'] font-bold text-sm text-[#191B24] leading-snug line-clamp-2">
                  {step.title}
                </h3>
              </button>
            );
          })}
        </div>
      </div>

      {/* Deep Dive Panel for Current Active Phase */}
      {activeStep && (
        <div className="border-2 border-[#191B24] bg-white p-6 sm:p-10 shadow-[8px_8px_0px_#191B24] animate-in fade-in duration-150">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Phase Focus & Mindset */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-['IBM_Plex_Mono'] text-xs font-bold text-[#FF633D] uppercase">
                  ACTIVE PHASE // STEP {activeStep.step}
                </span>
                <span className="text-[#8E929E]">•</span>
                <span className="font-['IBM_Plex_Mono'] text-xs text-[#565968]">
                  {activeStep.phase}
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-black font-['Space_Grotesk'] text-[#191B24] mb-4">
                {activeStep.title}
              </h3>

              <p className="font-['IBM_Plex_Mono'] text-sm sm:text-base text-[#565968] leading-relaxed mb-6">
                {activeStep.summary}
              </p>

              <div className="bg-[#EBE7DC] border-l-4 border-[#173FE5] p-4 text-xs font-['IBM_Plex_Mono'] text-[#191B24]">
                <strong className="block text-[#173FE5] mb-1">ENGINEERING MINDSET:</strong>
                &ldquo;{activeStep.mindset}&rdquo;
              </div>
            </div>

            {/* Right Column: Verified Deliverables */}
            <div className="lg:col-span-5 bg-[#F3F0E8] border-2 border-[#191B24] p-6 shadow-[4px_4px_0px_#191B24]">
              <div className="flex items-center justify-between pb-3 border-b border-[#191B24]/20 mb-4">
                <span className="font-['Space_Grotesk'] font-bold text-xs uppercase tracking-wider text-[#191B24]">
                  PHASE ARTIFACTS &amp; DELIVERABLES
                </span>
                <GitCommit className="w-4 h-4 text-[#173FE5]" />
              </div>

              <ul className="space-y-3">
                {activeStep.deliverables.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs font-['IBM_Plex_Mono'] text-[#191B24] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#173FE5] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
