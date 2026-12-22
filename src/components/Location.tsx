import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import type { BakeryConfig } from '../types/bakery';
import { buildGeneralOccasionMessage, buildWhatsAppUrl } from '../utils/bakeryLogic';

interface LocationProps {
  config: BakeryConfig;
}

export function Location({ config }: LocationProps) {
  const whatsappHref = buildWhatsAppUrl(
    config.whatsapp,
    buildGeneralOccasionMessage(config.businessName, 'bakery pickup or visit')
  );

  return (
    <section aria-labelledby="location-heading" className="py-14 sm:py-18 bg-white border-b border-[#E5DDD4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FAF8F5] rounded-2xl border border-[#E5DDD4] p-6 sm:p-8">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B] mb-2">
                  Visit The Bakery
                </p>
                <h2 id="location-heading" className="font-display text-3xl font-semibold text-[#1F1A17]">
                  Pickup &amp; Tasting Counter
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#1F1A17]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#6B2D2B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-[#5C534D] mt-0.5 leading-relaxed">{config.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#6B2D2B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Opening Hours</p>
                    <p className="text-[#5C534D] mt-0.5">{config.openingHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#6B2D2B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <a
                      href={`tel:${config.phone.replace(/\s+/g, '')}`}
                      className="text-[#6B2D2B] hover:underline mt-0.5 inline-block"
                    >
                      {config.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E5DDD4] flex flex-wrap gap-3">
              <a
                href={config.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-xl transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#1F1A17] bg-white border border-[#D7CCC0] hover:border-[#6B2D2B] rounded-xl transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#6B2D2B]" aria-hidden="true" />
                <span>WhatsApp Bakery</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#E5DDD4] bg-[#F2EDE7] min-h-[300px] flex flex-col justify-between">
            <iframe
              title={`${config.businessName} location map`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(config.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[320px] border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
