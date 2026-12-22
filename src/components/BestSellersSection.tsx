import { ArrowRight } from 'lucide-react';
import { CAKE_CATEGORIES, type BakeryConfig, type CakeCategory, type Product } from '../types/bakery';
import { ProductCard } from './ProductCard';

interface BestSellersSectionProps {
  products: Product[];
  config: BakeryConfig;
  onViewDetails: (product: Product) => void;
  onBrowseCategory: (category: CakeCategory | 'All') => void;
}

const FEATURED_CATEGORIES: CakeCategory[] = [
  'Birthday Cakes',
  'Anniversary Cakes',
  'Wedding Cakes',
  'Chocolate Cakes',
  'Cupcakes',
  'Brownies',
];

export function BestSellersSection({
  products,
  config,
  onViewDetails,
  onBrowseCategory,
}: BestSellersSectionProps) {
  const bestSellers = products
    .filter((p) => p.isBestSeller)
    .slice(0, 6);

  return (
    <section aria-labelledby="bestsellers-heading" className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#E5DDD4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Best Sellers */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B] mb-2">
                Most Loved Bakes
              </p>
              <h2 id="bestsellers-heading" className="font-display text-3xl font-semibold text-[#1F1A17]">
                Signature Best Sellers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onBrowseCategory('All')}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B2D2B] hover:underline cursor-pointer"
            >
              <span>View Full Catalogue ({products.length})</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                config={config}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </div>

        {/* Popular Categories Strip */}
        <div className="pt-8 border-t border-[#E5DDD4]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1F1A17]">
              Popular Categories
            </h3>
            <span className="text-xs text-[#5C534D]">
              {CAKE_CATEGORIES.length} artisanal collections available
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {FEATURED_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onBrowseCategory(category)}
                className="p-4 text-left rounded-xl bg-white border border-[#E5DDD4] hover:border-[#6B2D2B] hover:bg-[#F2EDE7]/60 transition-colors cursor-pointer"
              >
                <span className="block text-sm font-semibold text-[#1F1A17] leading-snug">
                  {category}
                </span>
                <span className="block text-xs text-[#6B2D2B] mt-1 font-medium">
                  Explore →
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
