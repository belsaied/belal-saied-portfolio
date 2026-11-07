import React, { useState } from 'react';
import {
  ExternalLink,
  Layers,
  Cpu,
  ShieldAlert,
  ShieldCheck,
  Database,
  ArrowUpRight,
  Terminal
} from 'lucide-react';
import { GithubIcon } from '../common/Icons';
import type { Project } from '../../types';
import { MicroservicesTopology } from './MicroservicesTopology';

interface Props {
  project: Project;
}

export const ProjectCard: React.FC<Props> = ({ project }) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'stack' | 'highlights'>('architecture');

  const isMicroservices = project.id === 'ecommerce-microservices';

  return (
    <article
      id={`project-${project.id}`}
      className="border-2 border-[#191B24] bg-white shadow-[8px_8px_0px_#191B24] transition-all mb-16 relative"
      aria-labelledby={`heading-${project.id}`}
    >
      {/* Editorial Header Ribbon */}
      <div className="border-b-2 border-[#191B24] bg-[#EBE7DC] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-['Space_Grotesk'] font-black text-xl text-[#173FE5] bg-white border border-[#191B24] px-2.5 py-0.5 shadow-[2px_2px_0px_#191B24]">
            PROJECT {project.number}
          </span>
          <span className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#191B24] tracking-wider uppercase">
            {project.role}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-['IBM_Plex_Mono'] text-[11px] bg-[#D5F36B] text-[#191B24] px-2.5 py-1 border border-[#191B24] font-bold">
            {project.architectureType.split('/')[0]?.trim()}
          </span>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-6 sm:p-8">
        <div className="max-w-3xl mb-6">
          <h3
            id={`heading-${project.id}`}
            className="text-3xl sm:text-4xl font-black font-['Space_Grotesk'] tracking-tight text-[#191B24] mb-3 leading-tight"
          >
            {project.title}
          </h3>
          <p className="font-['Instrument_Serif'] italic text-xl sm:text-2xl text-[#FF633D] mb-4 leading-snug">
            {project.tagline}
          </p>
          <p className="font-['IBM_Plex_Mono'] text-sm sm:text-base text-[#565968] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap items-center gap-2 border-b-2 border-[#191B24] pb-2 mb-6">
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-4 py-2 font-['IBM_Plex_Mono'] text-xs font-bold uppercase tracking-wider border-2 transition-all ${
              activeTab === 'architecture'
                ? 'bg-[#173FE5] text-white border-[#191B24] shadow-[3px_3px_0px_#191B24]'
                : 'bg-[#F3F0E8] text-[#191B24] border-[#191B24]/30 hover:border-[#191B24]'
            }`}
          >
            01 // SYSTEM ARCHITECTURE
          </button>

          <button
            onClick={() => setActiveTab('stack')}
            className={`px-4 py-2 font-['IBM_Plex_Mono'] text-xs font-bold uppercase tracking-wider border-2 transition-all ${
              activeTab === 'stack'
                ? 'bg-[#173FE5] text-white border-[#191B24] shadow-[3px_3px_0px_#191B24]'
                : 'bg-[#F3F0E8] text-[#191B24] border-[#191B24]/30 hover:border-[#191B24]'
            }`}
          >
            02 // TECH STACK &amp; INFRASTRUCTURE
          </button>

          <button
            onClick={() => setActiveTab('highlights')}
            className={`px-4 py-2 font-['IBM_Plex_Mono'] text-xs font-bold uppercase tracking-wider border-2 transition-all ${
              activeTab === 'highlights'
                ? 'bg-[#173FE5] text-white border-[#191B24] shadow-[3px_3px_0px_#191B24]'
                : 'bg-[#F3F0E8] text-[#191B24] border-[#191B24]/30 hover:border-[#191B24]'
            }`}
          >
            03 // KEY HIGHLIGHTS
          </button>
        </div>

        {/* Tab 1: Architecture Visualization */}
        {activeTab === 'architecture' && (
          <div className="animate-in fade-in duration-200">
            {isMicroservices && project.services ? (
              <MicroservicesTopology services={project.services} />
            ) : (
              /* Hospital Management System Architecture Breakdown */
              <div className="border-2 border-[#191B24] bg-[#F3F0E8] p-6 shadow-[6px_6px_0px_#191B24] my-4">
                <div className="flex items-center justify-between border-b border-[#191B24]/20 pb-3 mb-6">
                  <div>
                    <span className="font-['IBM_Plex_Mono'] text-xs text-[#173FE5] font-bold uppercase">
                      API LAYERED ARCHITECTURE // ASP.NET CORE
                    </span>
                    <h4 className="font-['Space_Grotesk'] font-bold text-xl text-[#191B24]">
                      Hospital Operations &amp; Clinical Pipeline
                    </h4>
                  </div>
                  <span className="font-['IBM_Plex_Mono'] text-xs bg-[#D5F36B] px-2 py-1 border border-[#191B24] font-bold">
                    RELATIONAL INTEGRITY
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-white border-2 border-[#191B24] p-4 shadow-[3px_3px_0px_#191B24]">
                    <div className="flex items-center gap-2 text-xs font-['IBM_Plex_Mono'] text-[#173FE5] font-bold mb-2">
                      <ShieldCheck className="w-4 h-4" />
                      SECURITY &amp; RBAC
                    </div>
                    <p className="font-['IBM_Plex_Mono'] text-xs text-[#565968] leading-relaxed">
                      JWT authentication with refresh token lifecycle, email confirmation on signup, and multi-tier authorization policies protecting sensitive medical records.
                    </p>
                  </div>

                  <div className="bg-white border-2 border-[#191B24] p-4 shadow-[3px_3px_0px_#191B24]">
                    <div className="flex items-center gap-2 text-xs font-['IBM_Plex_Mono'] text-[#FF633D] font-bold mb-2">
                      <Database className="w-4 h-4" />
                      RELATIONAL SCHEMA
                    </div>
                    <p className="font-['IBM_Plex_Mono'] text-xs text-[#565968] leading-relaxed">
                      Entity Framework Core code-first migrations with SQL Server. Indexed doctor availability, patient histories, and clinical appointment bookings.
                    </p>
                  </div>

                  <div className="bg-white border-2 border-[#191B24] p-4 shadow-[3px_3px_0px_#191B24]">
                    <div className="flex items-center gap-2 text-xs font-['IBM_Plex_Mono'] text-[#191B24] font-bold mb-2">
                      <ShieldAlert className="w-4 h-4" />
                      ERROR MIDDLEWARE
                    </div>
                    <p className="font-['IBM_Plex_Mono'] text-xs text-[#565968] leading-relaxed">
                      Centralized exception handling middleware transforming unhandled faults into standard RFC 7807 Problem Details with trace correlation IDs.
                    </p>
                  </div>
                </div>

                <div className="bg-[#EBE7DC] border border-[#191B24]/30 p-4 font-['IBM_Plex_Mono'] text-xs text-[#191B24]">
                  <strong className="text-[#173FE5]">Core Design Pattern:</strong> Domain entity segregation with Repository and Service patterns, ensuring zero coupling between HTTP controllers and database access logic.
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Tech Stack & Infrastructure */}
        {activeTab === 'stack' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div>
              <h4 className="font-['Space_Grotesk'] font-bold text-sm uppercase tracking-wider text-[#191B24] mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#173FE5]" />
                Core Backend Technologies:
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.coreTech.map((tech, i) => (
                  <span
                    key={i}
                    className="font-['IBM_Plex_Mono'] text-xs font-semibold px-3 py-1.5 bg-[#F3F0E8] border border-[#191B24] shadow-[2px_2px_0px_#191B24] text-[#191B24]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-['Space_Grotesk'] font-bold text-sm uppercase tracking-wider text-[#191B24] mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#FF633D]" />
                Infrastructure &amp; Tooling:
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.infrastructure.map((inf, i) => (
                  <span
                    key={i}
                    className="font-['IBM_Plex_Mono'] text-xs px-3 py-1.5 bg-[#EBE7DC] border border-[#191B24]/30 text-[#191B24]"
                  >
                    {inf}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-['Space_Grotesk'] font-bold text-sm uppercase tracking-wider text-[#191B24] mb-3 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#191B24]" />
                Architectural Patterns &amp; Standards:
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.patterns.map((pat, i) => (
                  <span
                    key={i}
                    className="font-['IBM_Plex_Mono'] text-xs px-3 py-1.5 bg-white border border-[#173FE5] text-[#173FE5] font-medium"
                  >
                    {pat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Highlights */}
        {activeTab === 'highlights' && (
          <div className="bg-[#F3F0E8] border-2 border-[#191B24] p-6 shadow-[4px_4px_0px_#191B24] animate-in fade-in duration-200">
            <h4 className="font-['Space_Grotesk'] font-bold text-base text-[#191B24] mb-4">
              Verified Engineering Deliverables:
            </h4>
            <ul className="space-y-3">
              {project.highlights.map((h, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 font-['IBM_Plex_Mono'] text-xs sm:text-sm text-[#191B24] leading-relaxed"
                >
                  <span className="w-5 h-5 bg-[#173FE5] text-white flex items-center justify-center shrink-0 text-xs font-bold mt-0.5 border border-[#191B24]">
                    ✓
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Link CTAs */}
        <div className="mt-8 pt-6 border-t border-[#191B24]/20 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial btn-outline text-xs inline-flex items-center gap-2"
              title={`View ${project.title} on GitHub`}
            >
              <GithubIcon className="w-4 h-4" />
              <span>GITHUB REPOSITORY</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial btn-cobalt text-xs inline-flex items-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>LIVE DEMO</span>
              </a>
            )}
          </div>

          <div className="font-['IBM_Plex_Mono'] text-xs text-[#8E929E]">
            SOURCE AUDIT // PRODUCTION READY
          </div>
        </div>
      </div>
    </article>
  );
};
