import type { BakeryConfig, CakeCategory, Product, SortOption } from '../types/bakery';
import { filterAndSortProducts } from '../utils/bakeryLogic';
import { CategoryFilter } from './CategoryFilter';
import { ProductCard } from './ProductCard';
import { SizeFlavourEstimator } from './SizeFlavourEstimator';

interface ProductGridProps {
  products: Product[];
  config: BakeryConfig;
  selectedCategory: CakeCategory | 'All';
  onSelectCategory: (cat: CakeCategory | 'All') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  onViewDetails: (product: Product) => void;
  onOpenCustomCake: () => void;
}

export function ProductGrid({
  products,
  config,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onViewDetails,
  onOpenCustomCake,
}: ProductGridProps) {
  const filtered = filterAndSortProducts(products, {
    search: searchQuery,
    category: selectedCategory,
    sort: sortBy,
  });

  return (
    <section aria-labelledby="catalogue-heading" className="py-12 sm:py-16 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B] mb-2">
              Artisan Menu
            </p>
            <h1 id="catalogue-heading" className="font-display text-3xl sm:text-4xl font-semibold text-[#1F1A17]">
              Cake &amp; Dessert Catalogue
            </h1>
          </div>
          <button
            type="button"
            onClick={onOpenCustomCake}
            className="self-start md:self-auto px-4 py-2.5 text-xs font-semibold text-[#6B2D2B] bg-white border border-[#D7CCC0] hover:border-[#6B2D2B] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
          >
            Need a Custom Design? Request Here
          </button>
        </div>

        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          sortBy={sortBy}
          onSortChange={onSortChange}
          totalCount={filtered.length}
        />

        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E5DDD4] p-12 text-center">
            <h2 className="font-display text-xl font-semibold text-[#1F1A17]">
              No matching creations found
            </h2>
            <p className="text-sm text-[#5C534D] mt-2 max-w-md mx-auto">
              Try clearing your search or choosing a different category—or send us a custom cake brief and our pastry team will bake it to order.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('All');
                  onSearchChange('');
                }}
                className="px-4 py-2.5 text-xs font-semibold text-[#1F1A17] bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl cursor-pointer"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={onOpenCustomCake}
                className="px-4 py-2.5 text-xs font-semibold text-white bg-[#6B2D2B] rounded-xl cursor-pointer"
              >
                Request Custom Cake
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                config={config}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        )}

        <SizeFlavourEstimator config={config} />
      </div>
    </section>
  );
}
