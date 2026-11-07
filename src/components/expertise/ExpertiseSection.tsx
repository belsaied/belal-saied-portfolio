import React, { useState } from 'react';
import { skillCategories } from '../../data/skills';
import { Cpu, Terminal, Shield, Database, Radio, Wrench } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  'backend-engineering': <Cpu className="w-4 h-4 text-[#173FE5]" />,
  'software-architecture': <Terminal className="w-4 h-4 text-[#FF633D]" />,
  'distributed-systems': <Radio className="w-4 h-4 text-[#173FE5]" />,
  'databases-data': <Database className="w-4 h-4 text-[#191B24]" />,
  'security-identity': <Shield className="w-4 h-4 text-[#FF633D]" />,
  'devops-observability': <Wrench className="w-4 h-4 text-[#173FE5]" />
};

export const ExpertiseSection: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');

  const filteredCategories =
    activeCategoryId === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeCategoryId);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Editorial Section Header */}
      <div className="border-b-2 border-[#191B24] pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-3 h-3 bg-[#FF633D] border border-[#191B24]" />
            <span className="font-['IBM_Plex_Mono'] text-xs font-bold text-[#FF633D] uppercase tracking-widest">
              SECTION 02 // TECHNICAL CAPABILITIES
            </span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black font-['Space_Grotesk'] tracking-tight text-[#191B24]">
            ENGINEERING EXPERTISE.
          </h2>
        </div>

        <p className="font-['IBM_Plex_Mono'] text-sm text-[#565968] max-w-md">
          Structured architectural capabilities spanning high-throughput backend runtimes, distributed event buses, and zero-trust security perimeters.
        </p>
      </div>

      {/* Filter / Category Selector Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-[#191B24]/15">
        <button
          onClick={() => setActiveCategoryId('all')}
          className={`px-3 py-1.5 font-['IBM_Plex_Mono'] text-xs font-bold uppercase tracking-wider border-2 transition-all ${
            activeCategoryId === 'all'
              ? 'bg-[#191B24] text-[#D5F36B] border-[#191B24] shadow-[3px_3px_0px_#173FE5]'
              : 'bg-[#EBE7DC] text-[#191B24] border-[#191B24]/20 hover:border-[#191B24]'
          }`}
        >
          ALL CAPABILITIES [06]
        </button>

        {skillCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategoryId(cat.id)}
            className={`px-3 py-1.5 font-['IBM_Plex_Mono'] text-xs font-bold uppercase tracking-wider border-2 transition-all flex items-center gap-1.5 ${
              activeCategoryId === cat.id
                ? 'bg-[#173FE5] text-white border-[#191B24] shadow-[3px_3px_0px_#191B24]'
                : 'bg-[#F3F0E8] text-[#191B24] border-[#191B24]/20 hover:border-[#191B24]'
            }`}
          >
            <span>{cat.index}.</span>
            <span>{cat.title}</span>
          </button>
        ))}
      </div>

      {/* Editorial Grid: Asymmetric 6-Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((category) => (
          <div
            key={category.id}
            className="border-2 border-[#191B24] bg-white p-6 shadow-[6px_6px_0px_#191B24] flex flex-col justify-between transition-transform hover:-translate-y-1 hover:shadow-[8px_8px_0px_#173FE5]"
          >
            <div>
              {/* Category Header */}
              <div className="flex items-center justify-between border-b-2 border-[#191B24] pb-3 mb-4">
                <div className="flex items-center gap-2">
                  {categoryIcons[category.id]}
                  <span className="font-['Space_Grotesk'] font-bold text-lg text-[#191B24]">
                    {category.title}
                  </span>
                </div>
                <span className="font-['IBM_Plex_Mono'] text-xs font-bold text-[#8E929E]">
                  {category.index}
                </span>
              </div>

              {/* Subtitle & Role */}
              <p className="font-['Instrument_Serif'] italic text-base text-[#FF633D] mb-3 leading-snug">
                {category.subtitle}
              </p>

              <div className="bg-[#F3F0E8] p-3 border border-[#191B24]/20 mb-5 text-[11px] font-['IBM_Plex_Mono'] text-[#565968] leading-relaxed">
                <strong className="text-[#191B24] block mb-0.5">ARCHITECTURAL ROLE:</strong>
                {category.architecturalRole}
              </div>

              {/* Skills List with Annotations */}
              <div className="space-y-3">
                {category.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="border-l-2 border-[#173FE5] pl-3 py-1 group hover:border-[#FF633D] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-['Space_Grotesk'] font-bold text-sm text-[#191B24]">
                        {skill.name}
                      </span>
                      {skill.isCore && (
                        <span className="text-[9px] font-['IBM_Plex_Mono'] bg-[#D5F36B] text-[#191B24] px-1.5 py-0.5 border border-[#191B24] font-bold">
                          CORE
                        </span>
                      )}
                    </div>
                    <span className="block font-['IBM_Plex_Mono'] text-[10px] text-[#173FE5] font-semibold mt-0.5">
                      {skill.levelAnnotation}
                    </span>
                    <p className="font-['IBM_Plex_Mono'] text-[11px] text-[#565968] leading-tight mt-1">
                      {skill.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Meta Bar */}
            <div className="mt-6 pt-4 border-t border-[#191B24]/15 flex items-center justify-between text-[10px] font-['IBM_Plex_Mono'] text-[#8E929E]">
              <span>VERIFIED STACK</span>
              <span>C# &amp; .NET 9</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
