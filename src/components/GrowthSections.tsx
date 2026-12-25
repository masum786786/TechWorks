import React from 'react';
import { ArrowRight, BarChart3, CheckCircle2, MapPin, MousePointerClick, ShoppingCart, Store, Target, TrendingUp } from 'lucide-react';
import { PERFORMANCE_CLIENTS, SERVICE_DETAILS } from '../data/mockData';
import { ServiceDetailItem } from '../types';

interface Props {
  onSelectService: (serviceTitle: string) => void;
  onOpenServiceDetail: (detail: ServiceDetailItem) => void;
}

const byId = (id: string) => SERVICE_DETAILS.find((d) => d.id === id)!;

export const PerformanceMarketing: React.FC<Props> = ({ onSelectService, onOpenServiceDetail }) => {
  const pillars = [
    { icon: Target, title: 'Meta & Google Ads', text: 'Facebook, Instagram, Google Search, Performance Max and YouTube campaigns structured around one goal: profitable growth.' },
    { icon: MousePointerClick, title: 'Funnels That Convert', text: 'Landing pages, lead forms and WhatsApp flows matched to every campaign, so clicks become enquiries and orders.' },
    { icon: BarChart3, title: 'Tracking & Clear Reporting', text: 'Pixel, Conversions API and GA4 setup with weekly reporting you can actually read — spend, leads, sales, next actions.' },
  ];
  const channels = ['meta-ads', 'google-ads', 'lead-generation', 'ecommerce-sales-campaigns', 'tracking-analytics'];

  return (
    <section id="performance-marketing" className="relative py-20 sm:py-28 bg-[#14171A] text-white overflow-hidden border-b border-black scroll-mt-20">
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="absolute -top-24 right-0 w-96 h-96 bg-[#B8860B]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 text-xs font-bold uppercase tracking-wider text-[#E3B93E] border border-white/15 mb-4">
              <TrendingUp className="w-3.5 h-3.5" /> Performance Marketing
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-4">
              Development builds it. <span className="text-[#E3B93E]">Performance marketing grows it.</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl">
              Right after software development, growth is our priority. We plan, launch and optimise paid campaigns across Meta and Google — with the tracking and creative testing needed to scale what works and stop what does not.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <button onClick={() => onSelectService('Performance Marketing')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-black bg-[#C99700] hover:bg-[#E3B93E] shadow-lg transition-all cursor-pointer">
                Request Performance Marketing <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => onOpenServiceDetail(byId('meta-ads'))}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-all cursor-pointer">
                Explore Ad Services
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80" alt="" className="w-full h-64 sm:h-80 object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                {['Meta Ads', 'Google Ads', 'Lead Generation', 'ROAS Campaigns'].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-3xl bg-white/[0.06] border border-white/10 p-6 sm:p-7 hover:bg-white/[0.09] hover:border-[#B8860B]/50 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-[#C99700] text-black flex items-center justify-center mb-5"><p.icon className="w-6 h-6" /></div>
              <h3 className="text-lg font-bold mb-2">{p.title}</h3>
              <p className="text-sm text-gray-300 leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2.5 mb-12">
          {channels.map((id) => {
            const item = byId(id);
            return (
              <button key={id} onClick={() => onOpenServiceDetail(item)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-[#C99700] hover:text-black border border-white/15 text-sm font-semibold transition-all cursor-pointer">
                {item.title} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl bg-white text-[#22252A] p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8860B] mb-2">Performance Marketing Clients</div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Brands we have worked with</h3>
            </div>
            <p className="text-sm text-[#6B7280] max-w-sm">Client names shown with location. Results and case details are shared on request during consultation.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PERFORMANCE_CLIENTS.map((client) => (
              <div key={client.name} className="rounded-2xl border border-[#E4E7EB] bg-[#F7F8FA] p-6 hover:border-[#B8860B] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-lg sm:text-xl font-extrabold leading-snug">{client.name}</div>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-[#B8860B] mt-2">
                      <MapPin className="w-4 h-4" /> {client.location}
                    </div>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#FBF6E3] border border-[#F0E3BC] text-[11px] font-bold uppercase tracking-wide text-[#8A6D00]">Client</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mt-4">
                  <CheckCircle2 className="w-4 h-4 text-[#B8860B] shrink-0" /> Performance marketing engagement
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const EcommerceSection: React.FC<Props> = ({ onSelectService, onOpenServiceDetail }) => {
  const marketplaces = ['flipkart', 'amazon', 'jiomart', 'meesho', 'kiranastore', 'myntra'];
  const ownStores = ['shopify-store', 'woocommerce-store', 'custom-ecommerce'];
  const names: Record<string, string> = {
    flipkart: 'Flipkart', amazon: 'Amazon', jiomart: 'JioMart', meesho: 'Meesho',
    kiranastore: 'KiranaStore', myntra: 'Myntra',
    'shopify-store': 'Shopify', 'woocommerce-store': 'WooCommerce', 'custom-ecommerce': 'Custom Store',
  };

  const PlatformCard = ({ id, dark = false }: { id: string; dark?: boolean }) => {
    const item = byId(id);
    return (
      <button type="button" onClick={() => onOpenServiceDetail(item)}
        className={`text-left rounded-3xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer group ${dark ? 'bg-[#1C1F22] border-[#1C1F22] text-white' : 'bg-white border-[#E4E7EB] hover:border-[#B8860B]'}`}>
        <div className="relative h-36 sm:h-40 overflow-hidden bg-gradient-to-br from-[#2A2E33] to-[#14171A]">
          <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
          <span className="absolute bottom-3 left-4 text-lg font-extrabold text-white">{names[id]}</span>
        </div>
        <div className="p-5">
          <div className={`text-sm font-bold leading-snug ${dark ? 'text-white' : 'text-[#22252A]'}`}>{item.title}</div>
          <p className={`text-xs leading-relaxed mt-1.5 line-clamp-2 ${dark ? 'text-gray-300' : 'text-[#6B7280]'}`}>{item.description}</p>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B8860B] mt-3">View details <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" /></span>
        </div>
      </button>
    );
  };

  return (
    <section id="ecommerce" className="py-20 sm:py-28 bg-[#F7F8FA] border-b border-[#EEF0F2] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white text-xs font-bold uppercase tracking-wider text-[#3A3F44] border border-[#D9DDE1] mb-4">
              <ShoppingCart className="w-3.5 h-3.5 text-[#B8860B]" /> E-commerce — All Platforms
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#16181A] tracking-tight leading-tight mb-4">Sell on every platform your customers use.</h2>
            <p className="text-base sm:text-lg text-[#555555] leading-relaxed">
              Marketplace seller setup and growth across India&apos;s biggest platforms — plus your own Shopify, WooCommerce or custom store. Tap any platform to see exactly what is included.
            </p>
          </div>
          <button onClick={() => onSelectService('E-commerce — All Platforms')}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-[#1C1F22] hover:bg-black shadow-md transition-all cursor-pointer">
            <Store className="w-4 h-4 text-[#C99700]" /> Start Selling Online
          </button>
        </div>

        <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#8A8F94] mb-5">Marketplaces</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-12">
          {marketplaces.map((id) => <PlatformCard key={id} id={id} />)}
        </div>

        <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#8A8F94] mb-5">Your Own Online Store</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {ownStores.map((id) => <PlatformCard key={id} id={id} dark />)}
        </div>
      </div>
    </section>
  );
};
