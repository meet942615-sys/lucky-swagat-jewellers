import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import type { BakeryConfig } from '../types/bakery';
import { buildGeneralOccasionMessage, buildWhatsAppUrl } from '../utils/bakeryLogic';

export type ActiveRoute = 'home' | 'catalogue' | 'product' | 'custom' | 'admin';

interface NavbarProps {
  config: BakeryConfig;
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute, sectionId?: string) => void;
}

export function Navbar({ config, activeRoute, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    config.whatsapp,
    buildGeneralOccasionMessage(config.businessName)
  );

  const handleLinkClick = (route: ActiveRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E5DDD4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (Single text element) */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1F1A17] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B2D2B]"
        >
          {config.businessName}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C534D]">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              activeRoute === 'home'
                ? 'text-[#1F1A17] underline underline-offset-8 decoration-[#6B2D2B] decoration-2'
                : 'hover:text-[#1F1A17]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('catalogue')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              activeRoute === 'catalogue' || activeRoute === 'product'
                ? 'text-[#1F1A17] underline underline-offset-8 decoration-[#6B2D2B] decoration-2'
                : 'hover:text-[#1F1A17]'
            }`}
          >
            Catalogue
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('custom')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              activeRoute === 'custom'
                ? 'text-[#1F1A17] underline underline-offset-8 decoration-[#6B2D2B] decoration-2'
                : 'hover:text-[#1F1A17]'
            }`}
          >
            Custom Cakes
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'instagram-showcase')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#1F1A17] transition-colors cursor-pointer"
          >
            Gallery
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'contact-section')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#1F1A17] transition-colors cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B2D2B]"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5DDD4] text-[#1F1A17] hover:bg-[#F2EDE7] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E5DDD4] bg-[#FAF8F5] px-4 py-4 space-y-1"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="w-full text-left px-3 py-3 text-base font-medium text-[#1F1A17] rounded-lg hover:bg-[#F2EDE7] cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('catalogue')}
            className="w-full text-left px-3 py-3 text-base font-medium text-[#1F1A17] rounded-lg hover:bg-[#F2EDE7] cursor-pointer"
          >
            Catalogue
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('custom')}
            className="w-full text-left px-3 py-3 text-base font-medium text-[#1F1A17] rounded-lg hover:bg-[#F2EDE7] cursor-pointer"
          >
            Custom Cakes
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'instagram-showcase')}
            className="w-full text-left px-3 py-3 text-base font-medium text-[#1F1A17] rounded-lg hover:bg-[#F2EDE7] cursor-pointer"
          >
            Gallery
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'contact-section')}
            className="w-full text-left px-3 py-3 text-base font-medium text-[#1F1A17] rounded-lg hover:bg-[#F2EDE7] cursor-pointer"
          >
            Contact & Visit
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('admin')}
            className="w-full text-left px-3 py-3 text-sm font-medium text-[#5C534D] rounded-lg hover:bg-[#F2EDE7] cursor-pointer"
          >
            Owner Dashboard
          </button>
          <div className="pt-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#6B2D2B] rounded-lg"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
