import type { BakeryConfig } from '../types/bakery';
import type { ActiveRoute } from './Navbar';

interface FooterProps {
  config: BakeryConfig;
  onNavigate: (route: ActiveRoute, sectionId?: string) => void;
}

export function Footer({ config, onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#1F1A17] text-[#E5DDD4] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-display text-2xl font-semibold text-white">
              {config.businessName}
            </p>
            <p className="mt-2 text-sm text-[#C6BBAE] leading-relaxed">
              {config.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-[#C6BBAE]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalogue')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Cake Catalogue
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('custom')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Custom Cake Studio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'instagram-showcase')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Instagram Gallery
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Bakery Desk
            </h3>
            <ul className="space-y-2 text-sm text-[#C6BBAE]">
              <li>{config.openingHours}</li>
              <li>{config.address}</li>
              <li>
                <a href={`tel:${config.phone.replace(/\s+/g, '')}`} className="hover:text-white">
                  {config.phone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Connect &amp; Manage
            </h3>
            <ul className="space-y-2 text-sm text-[#C6BBAE]">
              <li>
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Instagram (@{config.instagramUsername})
                </a>
              </li>
              <li>
                <a
                  href={config.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Leave a Google Review
                </a>
              </li>
              <li>
                <a
                  href={config.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Directions on Google Maps
                </a>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="text-xs font-semibold text-white/90 underline underline-offset-4 hover:text-white cursor-pointer"
                >
                  Owner Dashboard
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A39689]">
          <p>
            © {new Date().getFullYear()} {config.businessName}. Handcrafted with care.
          </p>
          <p>Free city delivery above {config.currency}{config.freeDeliveryThreshold}</p>
        </div>
      </div>
    </footer>
  );
}
