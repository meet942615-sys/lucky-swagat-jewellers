import { ArrowRight, Tag } from 'lucide-react';
import type { BakeryConfig, CakeCategory, SpecialOffer } from '../types/bakery';
import { buildGeneralOccasionMessage, buildWhatsAppUrl } from '../utils/bakeryLogic';

interface OffersProps {
  offers: SpecialOffer[];
  config: BakeryConfig;
  onSelectOfferCategory: (category: CakeCategory) => void;
}

export function Offers({ offers, config, onSelectOfferCategory }: OffersProps) {
  const activeOffers = offers.filter((o) => o.active);
  if (activeOffers.length === 0) return null;

  return (
    <section aria-labelledby="offers-heading" className="py-14 sm:py-18 bg-white border-b border-[#E5DDD4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B] mb-2">
              Seasonal Privileges
            </p>
            <h2 id="offers-heading" className="font-display text-3xl font-semibold text-[#1F1A17]">
              Special Bakery Offers
            </h2>
          </div>
          <p className="text-sm text-[#5C534D]">
            Mention the offer title when confirming your order on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activeOffers.map((offer) => {
            const whatsappHref = buildWhatsAppUrl(
              config.whatsapp,
              buildGeneralOccasionMessage(config.businessName, `cake with offer "${offer.title}"`)
            );

            return (
              <article
                key={offer.id}
                className="flex flex-col justify-between bg-[#FAF8F5] rounded-2xl border border-[#E5DDD4] p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#6B2D2B]">
                    <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{offer.validity}</span>
                    {offer.discountCode && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{offer.discountCode}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#1F1A17] mt-3">
                    {offer.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#5C534D] leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5DDD4]">
                  {offer.targetCategory ? (
                    <button
                      type="button"
                      onClick={() => onSelectOfferCategory(offer.targetCategory!)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B2D2B] hover:text-[#54211F] cursor-pointer"
                    >
                      <span>{offer.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B2D2B] hover:text-[#54211F]"
                    >
                      <span>{offer.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
