import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Terminal } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  index: string;
}

const navItems: NavItem[] = [
  { label: 'HOME', href: '#hero', index: '00' },
  { label: 'WORK', href: '#work', index: '01' },
  { label: 'EXPERTISE', href: '#expertise', index: '02' },
  { label: 'APPROACH', href: '#approach', index: '03' },
  { label: 'ABOUT', href: '#about', index: '04' },
  { label: 'CONTACT', href: '#contact', index: '05' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['hero', 'work', 'expertise', 'approach', 'about', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F3F0E8]/90 backdrop-blur-md border-b border-[#191B24]/15 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
      role="banner"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        {/* Left: Monogram */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="group flex items-center gap-3 text-decoration-none"
          aria-label="Belal Saied Home"
        >
          <div className="w-10 h-10 bg-[#173FE5] text-[#F3F0E8] font-bold font-['Space_Grotesk'] text-lg flex items-center justify-center border-2 border-[#191B24] shadow-[2px_2px_0px_#191B24] transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[4px_4px_0px_#191B24]">
            BS.
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-['Space_Grotesk'] font-bold text-sm tracking-tight text-[#191B24] leading-none">
              BELAL SAIED
            </span>
            <span className="font-['IBM_Plex_Mono'] text-[11px] text-[#565968] tracking-widest uppercase mt-0.5">
              .NET ARCHITECT
            </span>
          </div>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2 px-3 py-1.5 border border-[#191B24]/15 bg-[#EBE7DC]/60 backdrop-blur-sm"
          aria-label="Main Navigation"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`px-3 py-1 text-xs font-['IBM_Plex_Mono'] font-medium tracking-wider transition-all duration-200 relative ${
                  isActive
                    ? 'text-[#173FE5] font-semibold bg-white border border-[#191B24]/20 shadow-[1px_1px_0px_#191B24]'
                    : 'text-[#191B24] hover:text-[#173FE5] hover:bg-[#F3F0E8]'
                }`}
              >
                <span className="text-[10px] text-[#8E929E] mr-1">{item.index}.</span>
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Availability Indicator & "LET'S TALK" CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-2 px-2.5 py-1 bg-[#D5F36B]/25 border border-[#191B24]/20 text-[11px] font-['IBM_Plex_Mono'] text-[#191B24]">
            <span className="w-2 h-2 rounded-full bg-[#173FE5] animate-pulse" />
            <span className="tracking-wider uppercase font-semibold">Available for Roles</span>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="group inline-flex items-center gap-1.5 px-4 py-2 bg-[#FF633D] text-white border-2 border-[#191B24] font-['IBM_Plex_Mono'] text-xs font-bold tracking-wider uppercase shadow-[3px_3px_0px_#191B24] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#191B24] transition-all"
          >
            <span>LET&apos;S TALK</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="px-2.5 py-1.5 bg-[#FF633D] text-white border border-[#191B24] font-['IBM_Plex_Mono'] text-[11px] font-bold tracking-wider shadow-[2px_2px_0px_#191B24]"
          >
            TALK
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Toggle Navigation Menu"
            className="w-10 h-10 border-2 border-[#191B24] bg-[#EBE7DC] flex items-center justify-center text-[#191B24] shadow-[2px_2px_0px_#191B24] active:translate-x-0.5 active:translate-y-0.5"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-b-2 border-[#191B24] bg-[#F3F0E8] px-6 py-6 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between pb-3 border-b border-[#191B24]/15">
              <span className="font-['IBM_Plex_Mono'] text-xs text-[#565968] flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#173FE5]" />
                NAVIGATION SYSTEM
              </span>
              <span className="text-[10px] font-['IBM_Plex_Mono'] bg-[#D5F36B] px-2 py-0.5 border border-[#191B24] font-bold">
                ONLINE
              </span>
            </div>

            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="flex items-center justify-between py-2 px-3 border border-[#191B24]/10 bg-[#EBE7DC]/40 text-[#191B24] font-['Space_Grotesk'] font-bold text-base hover:bg-[#173FE5] hover:text-white transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-['IBM_Plex_Mono'] text-xs opacity-60">{item.index}</span>
              </a>
            ))}

            <div className="pt-3 border-t border-[#191B24]/15 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs font-['IBM_Plex_Mono'] text-[#565968]">
                <span className="w-2 h-2 rounded-full bg-[#173FE5] animate-ping" />
                <span>Cairo, Egypt • Distributed Backend</span>
              </div>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="w-full text-center py-2.5 bg-[#173FE5] text-white border-2 border-[#191B24] font-['IBM_Plex_Mono'] font-bold text-xs uppercase tracking-wider shadow-[3px_3px_0px_#191B24]"
              >
                LET&apos;S TALK →
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
