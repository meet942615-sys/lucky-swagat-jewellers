import { Search, SlidersHorizontal } from 'lucide-react';
import { CAKE_CATEGORIES, type CakeCategory, type SortOption } from '../types/bakery';

interface CategoryFilterProps {
  selectedCategory: CakeCategory | 'All';
  onSelectCategory: (category: CakeCategory | 'All') => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalCount: number;
}

export function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  totalCount,
}: CategoryFilterProps) {
  return (
    <div className="space-y-5">
      {/* Search & Sort Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <label htmlFor="catalogue-search" className="sr-only">
            Search cakes, flavours, or categories
          </label>
          <Search
            className="w-4 h-4 text-[#5C534D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="catalogue-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by cake name, flavour, or occasion..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#D7CCC0] rounded-xl text-[#1F1A17] placeholder:text-[#8C8178] focus:outline-none focus:border-[#6B2D2B]"
          />
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4">
          <span className="text-xs font-medium text-[#5C534D] tabular-nums whitespace-nowrap">
            {totalCount} {totalCount === 1 ? 'creation' : 'creations'}
          </span>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#5C534D]" aria-hidden="true" />
            <label htmlFor="catalogue-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="catalogue-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="px-3 py-2 text-sm bg-white border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B] cursor-pointer"
            >
              <option value="popular">Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">New Arrivals</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="tablist"
        aria-label="Cake categories"
        className="flex items-center gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible pb-2 sm:pb-0"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'All'}
          onClick={() => onSelectCategory('All')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedCategory === 'All'
              ? 'bg-[#6B2D2B] text-white border-[#6B2D2B]'
              : 'bg-white text-[#5C534D] border-[#E5DDD4] hover:text-[#1F1A17] hover:border-[#D7CCC0]'
          }`}
        >
          All Creations
        </button>
        {CAKE_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCategory(category)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#6B2D2B] text-white border-[#6B2D2B]'
                  : 'bg-white text-[#5C534D] border-[#E5DDD4] hover:text-[#1F1A17] hover:border-[#D7CCC0]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}
