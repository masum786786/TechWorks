import React from 'react';
import { Code2, Globe, Smartphone, TrendingUp, ShieldCheck, Cloud, Cpu, Sparkles, ShoppingCart, Megaphone, ArrowRight, Check, Eye } from 'lucide-react';
import { SERVICE_DETAILS, SERVICES } from '../data/mockData';
import { ServiceDetailItem } from '../types';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
  onOpenServiceDetail: (detail: ServiceDetailItem) => void;
}

const iconMap: Record<string, React.ElementType> = {
  Code2, Globe, Smartphone, TrendingUp, ShieldCheck, Cloud, Cpu, Sparkles, ShoppingCart, Megaphone,
};

export const Services: React.FC<ServicesProps> = ({ onSelectService, onOpenServiceDetail }) => {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white border-b border-[#EEF0F2] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F7F8FA] text-xs font-bold uppercase tracking-wider text-[#3A3F44] border border-[#E4E7EB] mb-4">Our Capabilities</div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#16181A] tracking-tight leading-tight mb-4">
              Software, Performance Marketing, E-commerce, AI &amp; Digital Growth
            </h2>
            <p className="text-base sm:text-lg text-[#555555] leading-relaxed">
              One partner to build your product and grow it — development first, performance marketing right after, then e-commerce, AI and digital marketing under one roof.
            </p>
          </div>
          <span className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F7F8FA] border border-[#E4E7EB] text-xs font-bold text-[#3A3F44]">
            <span className="w-2 h-2 rounded-full bg-[#B8860B]" /> {SERVICES.length} Core Specializations
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.iconName] || Code2;
            const detail = SERVICE_DETAILS.find((d) => d.id === service.detailId);
            const featured = service.id === 'performance-marketing';
            return (
              <article key={service.id}
                className={`rounded-3xl overflow-hidden flex flex-col border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 group ${featured ? 'bg-[#16181A] border-[#16181A] text-white shadow-xl' : 'bg-white border-[#E4E7EB] hover:border-[#B8860B]'}`}>
                <div className="relative h-36 overflow-hidden shrink-0 bg-gradient-to-br from-[#2A2E33] to-[#14171A]">
                  {service.image && <img src={service.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  {service.badge && (
                    <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-[#16181A] shadow-sm">{service.badge}</span>
                  )}
                  <div className="absolute bottom-3 left-4 w-11 h-11 rounded-2xl bg-white text-[#16181A] flex items-center justify-center shadow-lg">
                    <Icon className="w-6 h-6 text-[#B8860B]" />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className={`text-lg font-extrabold leading-snug mb-1 ${featured ? 'text-white' : 'text-[#16181A]'}`}>{service.title}</h3>
                  <div className={`text-xs font-semibold mb-3 ${featured ? 'text-[#E3B93E]' : 'text-[#B8860B]'}`}>{service.subtitle}</div>
                  <p className={`text-sm leading-relaxed mb-5 ${featured ? 'text-gray-300' : 'text-[#555555]'}`}>{service.description}</p>
                  <div className={`space-y-2 mb-6 pt-4 border-t ${featured ? 'border-white/10' : 'border-[#F1F3F5]'}`}>
                    {service.features.map((feat) => (
                      <div key={feat} className={`flex items-start gap-2 text-xs font-medium ${featured ? 'text-gray-200' : 'text-[#444444]'}`}>
                        <Check className="w-3.5 h-3.5 text-[#B8860B] shrink-0 mt-0.5" /><span>{feat}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto grid grid-cols-2 gap-2.5">
                    <button onClick={() => detail && onOpenServiceDetail(detail)}
                      className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${featured ? 'bg-white/10 border-white/20 text-white hover:bg-white/20' : 'bg-[#F7F8FA] border-[#E4E7EB] text-[#3A3F44] hover:border-[#B8860B]'}`}>
                      <Eye className="w-3.5 h-3.5 text-[#B8860B]" /> Details
                    </button>
                    <button onClick={() => onSelectService(service.title)}
                      className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm ${featured ? 'bg-[#C99700] text-black hover:bg-[#E3B93E]' : 'bg-[#1C1F22] text-white hover:bg-black'}`}>
                      Request <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
