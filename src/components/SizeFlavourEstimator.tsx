import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  CAKE_FLAVOURS,
  CAKE_SIZE_OPTIONS,
  type BakeryConfig,
  type CakeFlavour,
  type CakeSizeOption,
} from '../types/bakery';
import {
  buildWhatsAppUrl,
  calculateEstimatedPrice,
} from '../utils/bakeryLogic';

interface SizeFlavourEstimatorProps {
  config: BakeryConfig;
}

export function SizeFlavourEstimator({ config }: SizeFlavourEstimatorProps) {
  const [size, setSize] = useState<CakeSizeOption>('1 Kg');
  const [flavour, setFlavour] = useState<CakeFlavour>('Chocolate');

  const estimatedPrice = calculateEstimatedPrice(850, size, flavour, 1);

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsapp,
    `Hi ${config.businessName}, I used your cake estimator and would like to enquire about a ${size} ${flavour} cake (estimated starting around ${config.currency}${estimatedPrice}).`
  );

  return (
    <div className="bg-white rounded-2xl border border-[#E5DDD4] p-6 sm:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B]">
              Interactive Cake Estimator
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#1F1A17] mt-1">
              Estimate Your Cake Size &amp; Flavour
            </h3>
          </div>

          {/* Size Selector */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2.5">
              Select Weight / Size
            </p>
            <div className="flex flex-wrap gap-2">
              {CAKE_SIZE_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSize(option)}
                  aria-pressed={size === option}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    size === option
                      ? 'bg-[#1F1A17] text-white border-[#1F1A17]'
                      : 'bg-[#FAF8F5] text-[#1F1A17] border-[#E5DDD4] hover:border-[#6B2D2B]'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Flavour Selector */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2.5">
              Select Sponge &amp; Cream Flavour
            </p>
            <div className="flex flex-wrap gap-2">
              {CAKE_FLAVOURS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFlavour(item)}
                  aria-pressed={flavour === item}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    flavour === item
                      ? 'bg-[#6B2D2B] text-white border-[#6B2D2B]'
                      : 'bg-[#FAF8F5] text-[#1F1A17] border-[#E5DDD4] hover:border-[#6B2D2B]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Price Summary Box */}
        <div className="lg:col-span-4 bg-[#FAF8F5] rounded-xl border border-[#E5DDD4] p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#5C534D]">
              Estimated Starting Price
            </p>
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#1F1A17] mt-2 tabular-nums">
              {config.currency}
              {estimatedPrice.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-[#5C534D] mt-2">
              {size} · {flavour} sponge
            </p>
            <p className="text-xs text-[#5C534D] mt-3 leading-relaxed">
              Final pricing may vary according to fondant sculpting, fresh florals, tiered structure, and custom toppers.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-xl transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Confirm Quote on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
