import {
  Award,
  Clock,
  Flame,
  HeartHandshake,
  MessageCircle,
  Palette,
} from 'lucide-react';
import { BAKERY_IMAGES } from '../data/sampleBakeryData';
import type { BakeryConfig } from '../types/bakery';
import { SafeImage } from './SafeImage';

interface WhyChooseUsAndAboutProps {
  config: BakeryConfig;
}

const FEATURES = [
  {
    title: 'Freshly Baked',
    description: 'Every sponge is baked in small batches on the morning of your celebration—never frozen.',
    icon: Flame,
  },
  {
    title: 'Custom Designs',
    description: 'Tailored flavours, hand-piped scripts, botanical florals, and sculpted milestone tiers.',
    icon: Palette,
  },
  {
    title: 'Premium Ingredients',
    description: 'Single-origin Belgian chocolate, Madagascar vanilla bean, cultured butter, and real orchard fruit.',
    icon: Award,
  },
  {
    title: 'On-Time Delivery',
    description: 'Chilled, careful hand-delivery scheduled around your event timeline.',
    icon: Clock,
  },
  {
    title: 'Made For Your Occasion',
    description: 'Eggless and dietary-conscious recipes crafted without compromising texture or richness.',
    icon: HeartHandshake,
  },
  {
    title: 'Easy WhatsApp Ordering',
    description: 'Direct coordination with our pastry desk for quick quotes, photos, and delivery updates.',
    icon: MessageCircle,
  },
];

export function WhyChooseUsAndAbout({ config }: WhyChooseUsAndAboutProps) {
  return (
    <section aria-labelledby="about-heading" className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#E5DDD4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        {/* About Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 rounded-2xl overflow-hidden bg-[#F2EDE7] min-h-[260px] sm:min-h-[340px]">
            <SafeImage
              src={BAKERY_IMAGES.kitchenCraft}
              alt={`Pastry chef finishing a tiered buttercream cake in the ${config.businessName} kitchen`}
              loading="lazy"
              fallbackTitle={`${config.businessName} Kitchen`}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B] mb-2">
              Our Kitchen &amp; Craft
            </p>
            <h2 id="about-heading" className="font-display text-3xl sm:text-4xl font-semibold text-[#1F1A17] text-balance">
              Baked By Hand, Never Shortcuts
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5C534D] leading-relaxed">
              At {config.businessName}, every cake begins with real dairy cream, European couverture cocoa, and unhurried handmade preparation. Our studio kitchen follows strict food-grade hygiene protocols—temperature-controlled finishing rooms, sanitized tools for eggless batches, and fresh fruit compotes simmered in-house.
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#5C534D] leading-relaxed">
              Whether it is a 500g midnight surprise or a three-tier wedding centrepiece, we balance airy crumb with restraint in sweetness so every slice feels memorable.
            </p>
            <div className="mt-6 pt-5 border-t border-[#E5DDD4] grid grid-cols-3 gap-4 text-left">
              <div>
                <p className="font-display text-2xl font-semibold text-[#1F1A17] tabular-nums">100%</p>
                <p className="text-xs text-[#5C534D] mt-0.5">Baked fresh to order</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#1F1A17] tabular-nums">54%</p>
                <p className="text-xs text-[#5C534D] mt-0.5">Belgian couverture cocoa</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#1F1A17] tabular-nums">12+</p>
                <p className="text-xs text-[#5C534D] mt-0.5">Signature categories</p>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us Grid */}
        <div>
          <div className="mb-8">
            <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B] mb-2">
              The {config.businessName} Standard
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F1A17]">
              Why Families Trust Our Kitchen
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-[#E5DDD4] p-6 transition-shadow hover:shadow-sm"
                >
                  <Icon className="w-5 h-5 text-[#6B2D2B] mb-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <h4 className="font-display text-lg font-semibold text-[#1F1A17]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm text-[#5C534D] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
