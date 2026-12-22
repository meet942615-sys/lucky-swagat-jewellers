import { MessageCircle } from 'lucide-react';
import type { BakeryConfig } from '../types/bakery';
import { buildGeneralOccasionMessage, buildWhatsAppUrl } from '../utils/bakeryLogic';

interface WhatsAppButtonProps {
  config: BakeryConfig;
  contextSubject?: string;
}

export function WhatsAppButton({ config, contextSubject }: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(
    config.whatsapp,
    buildGeneralOccasionMessage(config.businessName, contextSubject)
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order on WhatsApp with ${config.businessName}`}
      className="lg:hidden fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-white bg-[#1E6B47] hover:bg-[#175538] rounded-full shadow-lg transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B47]"
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>Order on WhatsApp</span>
    </a>
  );
}
