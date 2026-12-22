import { useState } from 'react';
import { ExternalLink, Instagram, Play, X } from 'lucide-react';
import { SAMPLE_INSTAGRAM_GALLERY } from '../data/sampleBakeryData';
import type { BakeryConfig, InstagramShowcaseItem } from '../types/bakery';
import { SafeImage } from './SafeImage';

interface InstagramGalleryProps {
  config: BakeryConfig;
}

export function InstagramGallery({ config }: InstagramGalleryProps) {
  const [activeItem, setActiveItem] = useState<InstagramShowcaseItem | null>(null);

  return (
    <section aria-labelledby="gallery-heading" className="py-14 sm:py-18 bg-white border-b border-[#E5DDD4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B] mb-2">
              Studio Portfolio Preview
            </p>
            <h2 id="gallery-heading" className="font-display text-3xl font-semibold text-[#1F1A17]">
              Inside {config.businessName}
            </h2>
            <p className="mt-1.5 text-sm text-[#5C534D]">
              Curated cakes, behind-the-scenes decorating, new launches, and celebration moments. Click any frame to enlarge.
            </p>
          </div>
          <a
            href={config.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#6B2D2B] hover:underline whitespace-nowrap"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
            <span>Follow Us on Instagram</span>
          </a>
        </div>

        {/* Modern Responsive Grid / Masonry Feel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SAMPLE_INSTAGRAM_GALLERY.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              aria-label={`Preview gallery item: ${item.title}`}
              className="group relative text-left rounded-2xl overflow-hidden bg-[#F2EDE7] border border-[#E5DDD4] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B2D2B]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={item.imageUrl}
                  alt={`${item.title} — ${item.tag}`}
                  loading="lazy"
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {item.isReel && (
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 text-white flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                </span>
              )}

              <div className="p-4 bg-white">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#6B2D2B]">
                  {item.tag}
                </p>
                <h3 className="font-display text-base font-semibold text-[#1F1A17] mt-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5C534D] mt-1 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] bg-[#F2EDE7]">
              <SafeImage
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close gallery preview"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1F1A17] flex items-center justify-center shadow-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B]">
                  {activeItem.tag} · @{config.instagramUsername}
                </p>
                <h3 id="lightbox-title" className="font-display text-xl font-semibold text-[#1F1A17] mt-1">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#5C534D] mt-1.5">{activeItem.caption}</p>
              </div>
              <a
                href={config.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-xl whitespace-nowrap shrink-0"
              >
                <span>View on Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
