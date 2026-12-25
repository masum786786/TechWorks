import React, { useState } from 'react';
import { Code2, Menu, X, ShieldCheck, ArrowRight, ChevronDown } from 'lucide-react';
import { SERVICE_DETAILS, SERVICE_MENUS } from '../data/mockData';
import { ServiceDetailItem } from '../types';

interface NavbarProps {
  onOpenAdmin: () => void;
  onSelectService?: (serviceName: string) => void;
  onOpenServiceDetail?: (detail: ServiceDetailItem) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdmin, onOpenServiceDetail }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    setOpenMobileMenu(null);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollTo(href);
  };
  const openDetail = (detail: ServiceDetailItem) => {
    setMobileMenuOpen(false);
    setOpenMobileMenu(null);
    onOpenServiceDetail?.(detail);
  };
  const detailById = (id: string) => SERVICE_DETAILS.find((d) => d.id === id);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EEF0F2]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 h-20">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-xl bg-[#1C1F22] flex items-center justify-center shadow-md border border-gray-700">
              <Code2 className="w-6 h-6 text-[#C99700]" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-extrabold tracking-tight text-[#16181A]">Tech<span className="text-[#B8860B]">Works</span></span>
              <span className="hidden 2xl:block text-[9px] uppercase font-bold tracking-[0.14em] text-[#8A8F94] -mt-1 whitespace-nowrap">Software • Performance • E-commerce • AI</span>
            </div>
          </a>

          <nav className="hidden xl:flex items-center gap-1" aria-label="Services">
            {SERVICE_MENUS.map((menu) => (
              <div key={menu.label} className="relative group">
                <a href={menu.href} onClick={(e) => handleNavClick(e, menu.href)} aria-haspopup="true"
                  className="inline-flex items-center gap-1 px-2 2xl:px-3 py-2 text-[13px] 2xl:text-sm font-semibold text-[#3A3F44] hover:text-[#B8860B] transition-colors whitespace-nowrap">
                  {menu.label}
                  <ChevronDown className="w-3.5 h-3.5 text-[#B8860B] transition-transform duration-200 group-hover:rotate-180" />
                </a>
                <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2 z-50">
                  <div className="w-72 max-h-[70vh] overflow-y-auto rounded-2xl bg-white border border-[#E4E7EB] shadow-2xl shadow-black/10 p-2">
                    <div className="px-3 pt-2 pb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8A8F94]">{menu.label}</div>
                    {menu.detailIds.map((id) => {
                      const item = detailById(id);
                      if (!item) return null;
                      return (
                        <button key={id} type="button" onClick={() => openDetail(item)}
                          className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#F7F8FA] transition-colors group/item cursor-pointer">
                          <span className="flex items-center justify-between gap-2 text-sm font-semibold text-[#22252A] group-hover/item:text-[#B8860B]">
                            {item.title}
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover/item:opacity-100 transition-opacity shrink-0" />
                          </span>
                          <span className="block text-xs text-[#8A8F94] mt-0.5 leading-snug">{item.subtitle}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
            <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')} className="px-2 2xl:px-3 py-2 text-[13px] 2xl:text-sm font-semibold text-[#3A3F44] hover:text-[#B8860B] transition-colors whitespace-nowrap">Projects</a>
          </nav>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button onClick={onOpenAdmin} title="Admin Inquiries Management"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#3A3F44] hover:text-[#222222] bg-[#F5F6F7] hover:bg-[#EEF0F2] rounded-lg border border-[#D9DDE1] transition-all cursor-pointer shadow-xs">
              <ShieldCheck className="w-4 h-4 text-[#B8860B]" /><span>Admin</span>
            </button>
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex items-center gap-2 px-3.5 2xl:px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#1C1F22] hover:bg-[#222222] shadow-sm hover:shadow-md transition-all group whitespace-nowrap">
              <span>Request Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#C99700] group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          <div className="flex items-center gap-2 xl:hidden shrink-0">
            <button onClick={onOpenAdmin} title="Admin" className="sm:hidden p-2 text-[#3A3F44] bg-[#F5F6F7] rounded-lg border border-[#EEF0F2]">
              <ShieldCheck className="w-5 h-5 text-[#B8860B]" />
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu" aria-expanded={mobileMenuOpen}
              className="p-2.5 text-[#3A3F44] hover:bg-[#F5F6F7] rounded-lg border border-[#EEF0F2] transition-colors">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#EEF0F2] bg-white px-4 pt-3 pb-6 shadow-xl max-h-[calc(100dvh-5rem)] overflow-y-auto">
          <div className="flex flex-col gap-1 max-w-7xl mx-auto">
            {SERVICE_MENUS.map((menu) => {
              const expanded = openMobileMenu === menu.label;
              return (
                <div key={menu.label}>
                  <button type="button" onClick={() => setOpenMobileMenu(expanded ? null : menu.label)} aria-expanded={expanded}
                    className="w-full flex items-center justify-between px-4 py-3 text-base font-semibold text-[#22252A] hover:bg-[#F7F8FA] rounded-xl cursor-pointer">
                    {menu.label}
                    <ChevronDown className={`w-5 h-5 text-[#B8860B] transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
                  </button>
                  {expanded && (
                    <div className="ml-3 mb-2 pl-3 border-l-2 border-[#F0E3BC] flex flex-col">
                      {menu.detailIds.map((id) => {
                        const item = detailById(id);
                        if (!item) return null;
                        return (
                          <button key={id} type="button" onClick={() => openDetail(item)} className="text-left px-3 py-2.5 rounded-lg hover:bg-[#F7F8FA] cursor-pointer">
                            <span className="block text-sm font-semibold text-[#3A3F44]">{item.title}</span>
                            <span className="block text-xs text-[#8A8F94]">{item.subtitle}</span>
                          </button>
                        );
                      })}
                      <button type="button" onClick={() => scrollTo(menu.href)} className="text-left px-3 py-2.5 text-sm font-bold text-[#B8860B] cursor-pointer">
                        View all {menu.label} →
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
            {[{ name: 'About', href: '#about' }, { name: 'Projects', href: '#projects' }, { name: 'Experience', href: '#experience' }, { name: 'Contact', href: '#contact' }].map((link) => (
              <a key={link.name} href={link.href} onClick={(e) => handleNavClick(e, link.href)}
                className="px-4 py-3 text-base font-semibold text-[#22252A] hover:bg-[#F7F8FA] hover:text-[#B8860B] rounded-xl transition-colors">{link.name}</a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#EEF0F2] flex flex-col gap-2">
              <button onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#3A3F44] bg-[#F5F6F7] rounded-lg border border-[#D9DDE1] cursor-pointer">
                <ShieldCheck className="w-4 h-4 text-[#B8860B]" /><span>Admin Panel (Inquiries &amp; Leads)</span>
              </button>
              <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#1C1F22] rounded-lg shadow-sm">
                <span>Request Consultation</span><ArrowRight className="w-4 h-4 text-[#C99700]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
