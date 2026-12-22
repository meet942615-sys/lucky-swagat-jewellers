import {
  Baby,
  Cake,
  Gem,
  Gift,
  Heart,
  PartyPopper,
  Sparkles,
} from 'lucide-react';
import { OCCASION_OPTIONS, type CakeCategory, type OccasionOption } from '../types/bakery';
import { getCategoriesForOccasion } from '../utils/bakeryLogic';

interface OccasionSelectorProps {
  selectedOccasion: OccasionOption | null;
  onSelectOccasion: (occasion: OccasionOption) => void;
  onChooseCategory: (category: CakeCategory) => void;
}

const OCCASION_META: Record<OccasionOption, { icon: typeof Cake; hint: string }> = {
  Birthday: { icon: Cake, hint: 'Milestone & theme cakes' },
  Engagement: { icon: Gem, hint: 'Ring ceremony tiers' },
  Anniversary: { icon: Heart, hint: 'Intimate buttercream & velvet' },
  Wedding: { icon: Sparkles, hint: 'Multi-tier floral centrepieces' },
  'Baby Shower': { icon: Baby, hint: 'Pastel & gender-reveal bakes' },
  Party: { icon: PartyPopper, hint: 'Cupcakes, brownies & pastry boxes' },
  Other: { icon: Gift, hint: 'Bespoke celebrations & gifting' },
};

export function OccasionSelector({
  selectedOccasion,
  onSelectOccasion,
  onChooseCategory,
}: OccasionSelectorProps) {
  const matchedCategories = selectedOccasion ? getCategoriesForOccasion(selectedOccasion) : [];

  return (
    <section aria-labelledby="occasion-heading" className="py-12 sm:py-16 bg-white border-b border-[#E5DDD4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B] mb-2">
              Curated By Milestone
            </p>
            <h2 id="occasion-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#1F1A17]">
              What are you celebrating?
            </h2>
          </div>
          <p className="text-sm text-[#5C534D] max-w-md">
            Select your occasion to discover matching cake categories crafted for your table.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {OCCASION_OPTIONS.map((occasion) => {
            const Icon = OCCASION_META[occasion].icon;
            const isSelected = selectedOccasion === occasion;
            return (
              <button
                key={occasion}
                type="button"
                onClick={() => onSelectOccasion(occasion)}
                aria-pressed={isSelected}
                className={`group flex flex-col items-start text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B2D2B] ${
                  isSelected
                    ? 'bg-[#6B2D2B] text-white border-[#6B2D2B] shadow-sm'
                    : 'bg-[#FAF8F5] text-[#1F1A17] border-[#E5DDD4] hover:border-[#6B2D2B]/50 hover:bg-[#F2EDE7]'
                }`}
              >
                <Icon
                  className={`w-5 h-5 mb-3 transition-transform duration-200 group-hover:scale-105 ${
                    isSelected ? 'text-white' : 'text-[#6B2D2B]'
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold leading-tight">{occasion}</span>
                <span
                  className={`text-[11px] mt-1 leading-snug ${
                    isSelected ? 'text-white/80' : 'text-[#5C534D]'
                  }`}
                >
                  {OCCASION_META[occasion].hint}
                </span>
              </button>
            );
          })}
        </div>

        {selectedOccasion && (
          <div className="mt-6 p-4 sm:p-5 rounded-xl bg-[#FAF8F5] border border-[#E5DDD4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#1F1A17]">
                Recommended categories for {selectedOccasion}:
              </p>
              <p className="text-xs text-[#5C534D] mt-0.5">
                Click any category below to filter the full bakery catalogue.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {matchedCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onChooseCategory(cat)}
                  className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-white border border-[#D7CCC0] text-[#1F1A17] hover:bg-[#6B2D2B] hover:text-white hover:border-[#6B2D2B] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
