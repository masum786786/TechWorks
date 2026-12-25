import React, { useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { ServiceDetailItem } from '../types';

interface Props {
  detail: ServiceDetailItem | null;
  onClose: () => void;
  onRequestService: (preset: string) => void;
}

export const ServiceDetailModal: React.FC<Props> = ({ detail, onClose, onRequestService }) => {
  useEffect(() => {
    if (!detail) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [detail, onClose]);

  if (!detail) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true" aria-label={detail.title}>
      <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#E4E7EB] max-h-[92dvh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="relative h-52 sm:h-64 w-full bg-[#1C1F22] overflow-hidden shrink-0">
          <img src={detail.image} alt="" className="w-full h-full object-cover opacity-85" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
          <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 p-2 rounded-full bg-black/45 hover:bg-black/70 text-white transition-colors cursor-pointer">
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-5 left-5 right-5 sm:left-7 sm:right-7">
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#C99700] text-black mb-2.5">{detail.category}</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">{detail.title}</h2>
            <p className="text-sm text-gray-200 mt-1">{detail.subtitle}</p>
          </div>
        </div>

        <div className="p-5 sm:p-8 overflow-y-auto space-y-6">
          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">{detail.description}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#22252A] mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#B8860B]" /> What is included
              </h4>
              <div className="space-y-2">
                {detail.features.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm font-medium text-[#3A3F44] p-3 rounded-xl bg-[#F7F8FA] border border-[#EEF0F2]">
                    <CheckCircle2 className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" /><span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#22252A] mb-3">You receive</h4>
              <div className="space-y-2">
                {detail.deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm font-medium text-[#3A3F44] p-3 rounded-xl bg-[#FBF6E3] border border-[#F0E3BC]">
                    <CheckCircle2 className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" /><span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 bg-[#F7F8FA] border-t border-[#E4E7EB] flex flex-col-reverse sm:flex-row items-center justify-between gap-3 shrink-0">
          <button onClick={onClose} className="w-full sm:w-auto px-5 py-3 rounded-xl text-sm font-bold text-[#555555] bg-white border border-[#D9DDE1] hover:border-[#3A3F44] transition-colors cursor-pointer">Close</button>
          <button onClick={() => { onClose(); onRequestService(detail.preset); }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#1C1F22] hover:bg-black transition-colors cursor-pointer shadow-md">
            <span>Request This Service</span><ArrowRight className="w-4 h-4 text-[#C99700]" />
          </button>
        </div>
      </div>
    </div>
  );
};
