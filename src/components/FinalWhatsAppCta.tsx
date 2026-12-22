import { MessageCircle } from 'lucide-react';
import type { BakeryConfig } from '../types/bakery';
import { buildGeneralOccasionMessage, buildWhatsAppUrl } from '../utils/bakeryLogic';

interface FinalWhatsAppCtaProps {
  config: BakeryConfig;
  onOpenCustomCake: () => void;
}

export function FinalWhatsAppCta({ config, onOpenCustomCake }: FinalWhatsAppCtaProps) {
  const whatsappUrl = buildWhatsAppUrl(
    config.whatsapp,
    buildGeneralOccasionMessage(config.businessName)
  );

  return (
    <section aria-labelledby="final-cta-heading" className="py-14 sm:py-20 bg-[#6B2D2B] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-white/80 mb-3">
          {config.tagline}
        </p>
        <h2 id="final-cta-heading" className="font-display text-3xl sm:text-4xl font-semibold text-balance">
          Ready To Order Your Celebration Cake?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-white/85 max-w-xl mx-auto leading-relaxed">
          Message our bakery desk directly on WhatsApp for flavour pairings, same-day availability, or bespoke multi-tier designs.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#1F1A17] bg-white hover:bg-[#FAF8F5] rounded-xl transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#6B2D2B]" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onOpenCustomCake}
            className="px-6 py-3.5 text-sm font-semibold text-white border border-white/40 hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
          >
            Design a Custom Cake
          </button>
        </div>
      </div>
    </section>
  );
}
