import React, { useState } from 'react';
import { Database, Server, CheckCircle2 } from 'lucide-react';
import type { MicroserviceNode } from '../../types';

interface Props {
  services: MicroserviceNode[];
}

export const MicroservicesTopology: React.FC<Props> = ({ services }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(services[0]?.id || 'catalog-service');

  const activeService = services.find((s) => s.id === selectedServiceId) || services[0];

  return (
    <div className="border-2 border-[#191B24] bg-[#F3F0E8] shadow-[6px_6px_0px_#191B24] my-6">
      {/* Title Bar */}
      <div className="flex flex-wrap items-center justify-between border-b-2 border-[#191B24] bg-[#EBE7DC] px-4 py-3">
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-[#173FE5]" />
          <span className="font-['Space_Grotesk'] font-bold text-sm text-[#191B24]">
            MICROSERVICES RUNTIME EXPLORER
          </span>
          <span className="bg-[#D5F36B] text-[#191B24] text-[10px] font-['IBM_Plex_Mono'] font-bold px-2 py-0.5 border border-[#191B24]">
            .NET 9 + ASPIRE
          </span>
        </div>
        <span className="font-['IBM_Plex_Mono'] text-xs text-[#565968]">
          CLICK A NODE TO INSPECT SUBSYSTEM
        </span>
      </div>

      {/* Visual Service Nodes Grid (Interactive selector) */}
      <div className="p-4 sm:p-6 border-b border-[#191B24]/20 bg-[#E2DDD0]/30">
        <div className="text-[11px] font-['IBM_Plex_Mono'] text-[#8E929E] uppercase tracking-wider mb-3">
          // INDEPENDENT BOUNDED CONTEXTS &amp; POLYGLOT PERSISTENCE
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {services.map((svc) => {
            const isSelected = svc.id === selectedServiceId;
            return (
              <button
                key={svc.id}
                onClick={() => setSelectedServiceId(svc.id)}
                className={`text-left p-3.5 border-2 transition-all relative ${
                  isSelected
                    ? 'border-[#173FE5] bg-white shadow-[4px_4px_0px_#173FE5] -translate-y-1'
                    : 'border-[#191B24] bg-[#F3F0E8] hover:bg-white hover:shadow-[2px_2px_0px_#191B24]'
                }`}
                aria-pressed={isSelected}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-['IBM_Plex_Mono'] text-[10px] font-bold text-[#8E929E]">
                    {svc.port}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isSelected ? 'bg-[#173FE5] animate-pulse' : 'bg-[#D5F36B]'
                    }`}
                  />
                </div>
                <h4 className="font-['Space_Grotesk'] font-bold text-sm text-[#191B24] leading-snug mb-1">
                  {svc.name}
                </h4>
                <div className="flex items-center gap-1.5 text-[11px] font-['IBM_Plex_Mono'] text-[#565968]">
                  <Database className="w-3 h-3 text-[#FF633D]" />
                  <span>{svc.database}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Deep Inspection Panel for Selected Service */}
      {activeService && (
        <div className="p-4 sm:p-6 bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Service Overview & Responsibilities (7 cols) */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-['IBM_Plex_Mono'] text-xs text-[#173FE5] font-bold uppercase">
                  ACTIVE INSPECTION // {activeService.id.toUpperCase()}
                </span>
                <span className="text-[#8E929E]">•</span>
                <span className="font-['IBM_Plex_Mono'] text-xs text-[#565968]">
                  {activeService.role}
                </span>
              </div>

              <h3 className="font-['Space_Grotesk'] font-bold text-xl sm:text-2xl text-[#191B24] mb-3">
                {activeService.name}
              </h3>

              <p className="font-['IBM_Plex_Mono'] text-sm text-[#565968] leading-relaxed mb-4">
                {activeService.description}
              </p>

              <div className="mb-4">
                <h5 className="font-['Space_Grotesk'] font-bold text-xs uppercase tracking-wider text-[#191B24] mb-2">
                  Architectural Capabilities:
                </h5>
                <ul className="space-y-1.5">
                  {activeService.keyFeatures.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs font-['IBM_Plex_Mono'] text-[#191B24]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#173FE5] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Technical Specifications (5 cols) */}
            <div className="lg:col-span-5 bg-[#F3F0E8] border border-[#191B24]/20 p-4 flex flex-col gap-4">
              <div>
                <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#8E929E] uppercase tracking-wider block mb-1">
                  DEDICATED STORAGE ENGINE
                </span>
                <div className="flex items-center gap-2 font-['Space_Grotesk'] font-bold text-sm text-[#191B24]">
                  <Database className="w-4 h-4 text-[#FF633D]" />
                  <span>{activeService.database}</span>
                </div>
              </div>

              <div>
                <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#8E929E] uppercase tracking-wider block mb-1">
                  INTER-SERVICE COMMUNICATION PROTOCOLS
                </span>
                <ul className="space-y-1">
                  {activeService.communication.map((comm, idx) => (
                    <li
                      key={idx}
                      className="font-['IBM_Plex_Mono'] text-xs text-[#191B24] flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 bg-[#173FE5] rounded-full" />
                      <span>{comm}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#8E929E] uppercase tracking-wider block mb-1.5">
                  STACK &amp; DRIVERS
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeService.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-['IBM_Plex_Mono'] bg-white px-2 py-0.5 border border-[#191B24]/20 text-[#191B24]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cross-Cutting Infrastructure Grid */}
      <div className="border-t-2 border-[#191B24] bg-[#EBE7DC] px-4 py-3 flex flex-wrap items-center justify-between gap-4 text-xs font-['IBM_Plex_Mono']">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-bold text-[#191B24]">CROSS-CUTTING INGRESS &amp; OBSERVE:</span>
          <span className="bg-white px-2 py-0.5 border border-[#191B24]/20 text-[#173FE5]">
            Ocelot API Gateway
          </span>
          <span className="bg-white px-2 py-0.5 border border-[#191B24]/20 text-[#191B24]">
            RabbitMQ Event Broker
          </span>
          <span className="bg-white px-2 py-0.5 border border-[#191B24]/20 text-[#FF633D]">
            OpenTelemetry + Kibana
          </span>
        </div>
        <span className="text-[#565968]">DEPLOYED VIA DOCKER COMPOSE</span>
      </div>
    </div>
  );
};
