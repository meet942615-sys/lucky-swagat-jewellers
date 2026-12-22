import { ArrowUpRight, Box, MessageCircle } from 'lucide-react';
import type { BakeryConfig, Product } from '../types/bakery';
import {
  buildProductOrderMessage,
  buildWhatsAppUrl,
  hasValid3DModel,
} from '../utils/bakeryLogic';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  config: BakeryConfig;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, config, onViewDetails }: ProductCardProps) {
  const defaultSize = product.availableSizes[0] ?? '1 Kg';
  const defaultFlavour = product.availableFlavours[0] ?? 'Chocolate';
  const has3D = hasValid3DModel(product.model3D);

  const quickOrderUrl = buildWhatsAppUrl(
    config.whatsapp,
    buildProductOrderMessage({
      productName: product.name,
      size: defaultSize,
      flavour: defaultFlavour,
      quantity: 1,
      deliveryDate: 'Flexible / To be confirmed',
    })
  );

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-[#E5DDD4] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* 65-75% Visual Lead */}
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        aria-label={`View details for ${product.name}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EDE7] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B2D2B]"
      >
        <SafeImage
          src={product.images[0]}
          alt={`${product.name} — ${product.category} by ${config.businessName}`}
          loading="lazy"
          fallbackTitle={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {has3D && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1F1A17]/85 text-white text-[11px] font-semibold tracking-wide shadow-sm">
            <Box className="w-3 h-3" aria-hidden="true" />
            <span>3D</span>
          </span>
        )}
      </button>

      {/* Clean Content Body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Static metadata rendered as clean unboxed text (zero-pill discipline) */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#5C534D]">
          <span className="uppercase tracking-wider">{product.category}</span>
          {product.egglessAvailable && (
            <>
              <span aria-hidden="true">·</span>
              <span>Eggless option</span>
            </>
          )}
        </div>

        <h3 className="mt-2 font-display text-lg font-semibold text-[#1F1A17] leading-snug">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="text-left hover:text-[#6B2D2B] transition-colors cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-1.5 text-sm text-[#5C534D] line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4 border-t border-[#F2EDE7] flex items-center justify-between gap-2">
          <div className="shrink-0">
            <span className="text-[11px] uppercase tracking-wider text-[#5C534D] block whitespace-nowrap">
              From
            </span>
            <span className="text-base font-semibold text-[#1F1A17] tabular-nums whitespace-nowrap">
              {config.currency}
              {product.startingPrice.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-semibold text-[#1F1A17] bg-[#FAF8F5] hover:bg-[#F2EDE7] border border-[#E5DDD4] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>View Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <a
              href={quickOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order ${product.name} now on WhatsApp`}
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-lg transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Order Now</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
