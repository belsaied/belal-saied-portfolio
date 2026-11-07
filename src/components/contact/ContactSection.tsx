import React, { useState, useEffect } from 'react';
import {
  Mail,
  FileDown,
  ArrowUpRight,
  Copy,
  Check,
  Clock,
  MapPin,
  Send
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/Icons';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [cairoTime, setCairoTime] = useState<string>('');

  const email ='belalsaied78@gmail.com'; // Placeholder clearly marked for user replacement
  const linkedinUrl = 'https://www.linkedin.com/in/belal-saied/'; // Placeholder
  const githubUrl = 'https://github.com/belsaied'; // Placeholder

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Cairo',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).format(new Date());
        setCairoTime(timeStr);
      } catch (e) {
        setCairoTime('15:30:00');
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Container Box */}
      <div className="border-4 border-[#191B24] bg-white p-6 sm:p-12 lg:p-16 shadow-[12px_12px_0px_#173FE5] relative overflow-hidden">
        {/* Decorative corner tag */}
        <div className="absolute top-0 right-0 bg-[#FF633D] text-white font-['IBM_Plex_Mono'] text-xs font-bold px-4 py-1.5 border-b-2 border-l-2 border-[#191B24] uppercase tracking-wider">
          INITIATE CONNECTION
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Big Headline & Statement */}
          <div className="lg:col-span-7">
            <span className="font-['IBM_Plex_Mono'] text-xs font-bold text-[#173FE5] uppercase tracking-widest block mb-3">
              // SECTION 06 — GET IN TOUCH
            </span>

            <h2 className="text-4xl sm:text-6xl xl:text-7xl font-black font-['Space_Grotesk'] text-[#191B24] leading-[0.95] tracking-tighter mb-4">
              HAVE A SYSTEM<br />
              <span className="text-[#FF633D] underline decoration-4 decoration-[#D5F36B] underline-offset-8">
                TO BUILD?
              </span>
            </h2>

            <p className="font-['Instrument_Serif'] italic text-2xl sm:text-3xl text-[#191B24] leading-snug mb-4">
              Let&apos;s create something reliable, scalable, and meaningful.
            </p>

            <p className="font-['IBM_Plex_Mono'] text-sm sm:text-base text-[#565968] leading-relaxed mb-8 max-w-lg">
              Whether you are architecting a new distributed platform, restructuring a legacy backend, or evaluating high-throughput .NET engineering talent, let&apos;s talk architecture.
            </p>

            {/* Email Quick Action Card */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 bg-[#F3F0E8] border-2 border-[#191B24] max-w-lg shadow-[4px_4px_0px_#191B24]">
              <div className="flex items-center gap-2 px-2 text-[#173FE5]">
                <Mail className="w-5 h-5 shrink-0" />
                <span className="font-['IBM_Plex_Mono'] font-bold text-sm text-[#191B24]">
                  {email}
                </span>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  onClick={handleCopyEmail}
                  className="btn-editorial btn-outline py-2 px-3 text-xs inline-flex items-center gap-1.5"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#173FE5]" />
                      <span className="text-[#173FE5]">COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${email}`}
                  className="btn-editorial btn-cobalt py-2 px-3 text-xs inline-flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>SEND</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Channels & Telemetry Status */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="border-2 border-[#191B24] bg-[#EBE7DC] p-5">
              <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#8E929E] uppercase tracking-wider block mb-2">
                LIVE DISPATCH STATUS
              </span>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#173FE5] animate-ping" />
                  <span className="font-['Space_Grotesk'] font-bold text-sm text-[#191B24]">
                    Available for Full-Time &amp; Contracts
                  </span>
                </div>
                <span className="bg-[#D5F36B] text-[#191B24] text-[10px] font-['IBM_Plex_Mono'] font-bold px-2 py-0.5 border border-[#191B24]">
                  ACTIVE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#191B24]/15 text-xs font-['IBM_Plex_Mono'] text-[#565968]">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#FF633D]" />
                  <span>Cairo, Egypt</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#173FE5]" />
                  <span>{cairoTime || '15:30:00'} UTC+2</span>
                </div>
              </div>
            </div>

            {/* Social Links Cards */}
            <div className="space-y-2">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 bg-[#F3F0E8] border-2 border-[#191B24] font-['IBM_Plex_Mono'] text-xs font-bold text-[#191B24] hover:bg-[#173FE5] hover:text-white hover:border-[#191B24] transition-all group shadow-[3px_3px_0px_#191B24]"
              >
                <div className="flex items-center gap-3">
                  <LinkedinIcon className="w-4 h-4 text-[#173FE5] group-hover:text-white" />
                  <span>LINKEDIN // BELAL-SAIED</span>
                </div>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 bg-[#F3F0E8] border-2 border-[#191B24] font-['IBM_Plex_Mono'] text-xs font-bold text-[#191B24] hover:bg-[#191B24] hover:text-white transition-all group shadow-[3px_3px_0px_#191B24]"
              >
                <div className="flex items-center gap-3">
                  <GithubIcon className="w-4 h-4 text-[#191B24] group-hover:text-white" />
                  <span>GITHUB // BELALSAIED</span>
                </div>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="/assets/Belal-Saied-CV.pdf"
                download
                className="flex items-center justify-between p-3.5 bg-[#FF633D] text-white border-2 border-[#191B24] font-['IBM_Plex_Mono'] text-xs font-bold hover:bg-[#e54f2a] transition-all group shadow-[3px_3px_0px_#191B24]"
              >
                <div className="flex items-center gap-3">
                  <FileDown className="w-4 h-4" />
                  <span>DOWNLOAD CURRICULUM VITAE (PDF)</span>
                </div>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
