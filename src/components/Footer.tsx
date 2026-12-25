import React from 'react';
import {
  Mail,
  MapPin,
  Linkedin,
  Youtube,
  Instagram,
  ArrowUp,
  Lock,
  Code2,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/mockData';

interface FooterProps {
  onOpenAdmin: () => void;
}

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Performance Marketing', href: '#performance-marketing' },
  { label: 'E-commerce', href: '#ecommerce' },
  { label: '10+ Projects', href: '#projects' },
  { label: 'Process & Reviews', href: '#experience' },
  { label: 'Consultation', href: '#contact' },
];

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    {
      label: 'LinkedIn',
      href: COMPANY_INFO.socialLinks.linkedin,
      Icon: Linkedin,
    },
    {
      label: 'YouTube — @techworks-n2h',
      href: COMPANY_INFO.socialLinks.youtube,
      Icon: Youtube,
    },
    {
      label: 'Instagram — @the_tech_works',
      href: COMPANY_INFO.socialLinks.instagram,
      Icon: Instagram,
    },
  ];

  return (
    <footer className="bg-[#111315] text-white border-t border-[#2d3136]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand + social */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#25282C] border border-gray-700/80 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-[#B8860B]" />
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                Tech<span className="text-[#B8860B]">Works</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm mb-5">
              Software development, performance marketing, e-commerce and AI
              solutions — from Delhi to global clients.
            </p>
            <div className="flex items-center gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-10 h-10 rounded-xl bg-[#25282C] hover:bg-[#B8860B] text-gray-300 hover:text-white flex items-center justify-center transition-all border border-gray-700/80 hover:border-[#B8860B] active:scale-95"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Core capabilities */}
          <nav className="lg:col-span-3" aria-label="Core capabilities">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-300 mb-4">
              Core Capabilities
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a
                    href="#services"
                    className="hover:text-[#B8860B] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B8860B] shrink-0" />
                    <span>{svc.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Quick links */}
          <nav className="lg:col-span-2" aria-label="Quick links">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-300 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#B8860B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Headquarters */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-300 mb-4">
              Headquarters
            </h4>
            <div className="space-y-4 text-sm text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">
                    Location
                  </div>
                  <div className="font-medium">{COMPANY_INFO.address}</div>
                  <div className="text-xs text-gray-500">
                    Serving India &amp; international clients
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">
                    Official Email
                  </div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-medium text-gray-300 hover:text-[#B8860B] transition-colors break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
              <button
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25282C] hover:bg-[#3A3F44] text-[#B8860B] border border-gray-700/80 transition-colors text-xs font-semibold cursor-pointer active:scale-95"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin Portal</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500 text-center sm:text-left">
          <div>© {new Date().getFullYear()} TechWorks. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <span>English (EN)</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
