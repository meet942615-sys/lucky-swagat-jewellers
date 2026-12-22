import { ArrowRight, MessageCircle } from 'lucide-react';
import { BAKERY_IMAGES } from '../data/sampleBakeryData';
import type { BakeryConfig } from '../types/bakery';
import { buildGeneralOccasionMessage, buildWhatsAppUrl } from '../utils/bakeryLogic';
import { SafeImage } from './SafeImage';

interface HeroProps {
  config: BakeryConfig;
  onExploreCakes: () => void;
  onOpenCustomCake: () => void;
}

export function Hero({ config, onExploreCakes, onOpenCustomCake }: HeroProps) {
  const whatsappUrl = buildWhatsAppUrl(
    config.whatsapp,
    buildGeneralOccasionMessage(config.businessName)
  );

  return (
    <section className="relative border-b border-[#E5DDD4] bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wider uppercase text-[#6B2D2B] mb-4">
              {config.tagline}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.1] tracking-tight text-[#1F1A17] text-balance">
              Beautiful Cakes For Beautiful Moments
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#5C534D] leading-relaxed max-w-xl">
              Freshly baked cakes, handcrafted desserts and custom creations made specially for your celebrations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreCakes}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-xl transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B2D2B]"
              >
                <span>Explore Cakes</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#1F1A17] bg-white border border-[#D7CCC0] hover:border-[#6B2D2B] hover:bg-[#F2EDE7]/60 rounded-xl transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B2D2B]"
              >
                <MessageCircle className="w-4 h-4 text-[#6B2D2B]" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5DDD4] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5C534D]">
              <span>100% Freshly Baked Daily</span>
              <span aria-hidden="true">·</span>
              <span>Eggless Options Available</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenCustomCake}
                className="text-[#6B2D2B] font-medium underline underline-offset-4 hover:text-[#54211F] cursor-pointer"
              >
                Request a Custom Cake
              </button>
            </div>
          </div>

          {/* Right Hero Photography */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 w-full min-h-[260px] sm:min-h-[360px] lg:min-h-[430px] rounded-2xl overflow-hidden bg-[#F2EDE7] shadow-sm">
              <SafeImage
                src={BAKERY_IMAGES.hero}
                alt="Handcrafted two-tier buttercream celebration cake with fresh figs and white garden roses at CAKE STORIES"
                loading="eager"
                fallbackTitle="CAKE STORIES Signature Collection"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C534D]">
              <span className="font-medium text-[#1F1A17]">
                Vanilla Bean &amp; Fresh Fig Signature Tier
              </span>
              <span>
                {config.cityNeighborhood} · {config.openingHours}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
