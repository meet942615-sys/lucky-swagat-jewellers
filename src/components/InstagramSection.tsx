import { useEffect } from 'react';
import { ExternalLink, Instagram } from 'lucide-react';
import { BAKERY_IMAGES } from '../data/sampleBakeryData';
import type { BakeryConfig } from '../types/bakery';
import { SafeImage } from './SafeImage';

interface InstagramSectionProps {
  config: BakeryConfig;
}

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

export function InstagramSection({ config }: InstagramSectionProps) {
  const hasOfficialEmbedPermalink = Boolean(
    config.instagramEmbedPermalink &&
      config.instagramEmbedPermalink.startsWith('https://www.instagram.com/')
  );

  // Load Instagram's official embed.js only when a valid public permalink is configured
  useEffect(() => {
    if (!hasOfficialEmbedPermalink) return;
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.instagram.com/embed.js"]'
    );
    if (existingScript) {
      window.instgrm?.Embeds?.process();
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    script.onload = () => {
      window.instgrm?.Embeds?.process();
    };
    document.body.appendChild(script);
  }, [hasOfficialEmbedPermalink, config.instagramEmbedPermalink]);

  return (
    <section
      id="instagram-showcase"
      aria-labelledby="instagram-heading"
      className="py-14 sm:py-18 bg-[#FAF8F5] border-b border-[#E5DDD4]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B] mb-2">
              Social Journal
            </p>
            <h2 id="instagram-heading" className="font-display text-3xl font-semibold text-[#1F1A17]">
              Follow Us On Instagram
            </h2>
          </div>
          <a
            href={config.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#1F1A17] hover:bg-[#38302B] rounded-xl transition-colors whitespace-nowrap"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
            <span>View Instagram</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Authentic Profile Identity Card */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5DDD4] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-[#E5DDD4] bg-[#F2EDE7] shrink-0">
                  <SafeImage
                    src={BAKERY_IMAGES.hero}
                    alt={`${config.businessName} Instagram profile`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold text-[#1F1A17] truncate">
                    {config.businessName}
                  </h3>
                  <a
                    href={config.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#6B2D2B] hover:underline"
                  >
                    @{config.instagramUsername}
                  </a>
                </div>
              </div>

              <p className="mt-5 text-sm text-[#5C534D] leading-relaxed">
                {config.instagramBio}
              </p>

              <p className="mt-4 text-xs text-[#5C534D]">
                Daily kitchen stories · Custom cake reveals · Seasonal menu drops
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E5DDD4] flex flex-wrap items-center gap-3">
              <a
                href={config.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-xl transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Follow @{config.instagramUsername}</span>
              </a>
              <a
                href={config.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#1F1A17] bg-[#FAF8F5] border border-[#E5DDD4] hover:border-[#6B2D2B] rounded-xl transition-colors"
              >
                <span>Open Official Profile</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Official Embed Slot or Honest Transparent Fallback */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5DDD4] p-6 flex flex-col justify-between">
            {hasOfficialEmbedPermalink ? (
              <div className="w-full overflow-hidden">
                <blockquote
                  className="instagram-media w-full"
                  data-instgrm-permalink={config.instagramEmbedPermalink}
                  data-instgrm-version="14"
                >
                  <a
                    href={config.instagramEmbedPermalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#6B2D2B] underline"
                  >
                    View this post on Instagram (@{config.instagramUsername})
                  </a>
                </blockquote>
              </div>
            ) : (
              <div className="flex flex-col justify-between h-full gap-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C534D]">
                    Official Instagram Integration
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#1F1A17] mt-1.5">
                    Curated Visual Showcase &amp; Official Profile Link
                  </h3>
                  <p className="mt-2 text-sm text-[#5C534D] leading-relaxed">
                    Instagram does not permit unauthenticated live multi-post profile feeds inside external websites. To respect platform rules and keep this site honest, the gallery below showcases curated bakery highlights, while official live posts can be connected via an Instagram post permalink in Settings or the Meta Instagram Graph API.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="aspect-square rounded-xl overflow-hidden bg-[#F2EDE7]">
                    <SafeImage
                      src={BAKERY_IMAGES.chocTruffle}
                      alt="Belgian chocolate cake highlight"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square rounded-xl overflow-hidden bg-[#F2EDE7]">
                    <SafeImage
                      src={BAKERY_IMAGES.redVelvet}
                      alt="Berry mascarpone red velvet highlight"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square rounded-xl overflow-hidden bg-[#F2EDE7]">
                    <SafeImage
                      src={BAKERY_IMAGES.weddingFloral}
                      alt="Ivory garden rose wedding cake highlight"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-[#5C534D] pt-2 border-t border-[#F2EDE7]">
                  <span>Official handle: @{config.instagramUsername}</span>
                  <a
                    href={config.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#6B2D2B] hover:underline inline-flex items-center gap-1"
                  >
                    <span>See live feed on Instagram</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
