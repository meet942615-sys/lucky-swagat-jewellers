export const CAKE_CATEGORIES = [
  'Birthday Cakes',
  'Anniversary Cakes',
  'Wedding Cakes',
  'Engagement Cakes',
  'Chocolate Cakes',
  'Fondant Cakes',
  'Theme Cakes',
  'Baby Shower',
  'Cupcakes',
  'Brownies',
  'Pastries',
  'Custom Cakes',
] as const;

export type CakeCategory = (typeof CAKE_CATEGORIES)[number];

export const OCCASION_OPTIONS = [
  'Birthday',
  'Engagement',
  'Anniversary',
  'Wedding',
  'Baby Shower',
  'Party',
  'Other',
] as const;

export type OccasionOption = (typeof OCCASION_OPTIONS)[number];

export const CAKE_SIZE_OPTIONS = [
  '0.5 Kg',
  '1 Kg',
  '1.5 Kg',
  '2 Kg',
  '3 Kg+',
] as const;

export type CakeSizeOption = (typeof CAKE_SIZE_OPTIONS)[number];

export const CAKE_FLAVOURS = [
  'Chocolate',
  'Red Velvet',
  'Vanilla',
  'Butterscotch',
  'Black Forest',
  'Pineapple',
  'Custom',
] as const;

export type CakeFlavour = (typeof CAKE_FLAVOURS)[number];

export const ENQUIRY_STATUSES = [
  'New',
  'Contacted',
  'Confirmed',
  'Completed',
  'Cancelled',
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'newest';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CakeCategory;
  shortDescription: string;
  description: string;
  startingPrice: number;
  images: string[];
  availableSizes: CakeSizeOption[];
  availableFlavours: CakeFlavour[];
  customizationNotes: string[];
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  popularityScore: number;
  createdAt: string;
  egglessAvailable?: boolean;
  model3D?: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  description: string;
  validity: string;
  ctaLabel: string;
  targetCategory?: CakeCategory;
  discountCode?: string;
  active: boolean;
  expiresAtIso?: string;
}

export interface CustomerReview {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  occasion: string;
  dateLabel: string;
  avatarUrl?: string;
  isSampleDemo: boolean;
}

export interface InstagramShowcaseItem {
  id: string;
  title: string;
  caption: string;
  tag: 'Cakes' | 'Behind the Scenes' | 'New Launches' | 'Customer Celebrations' | 'Reels Preview' | 'Bakery Moments';
  imageUrl: string;
  isReel?: boolean;
  postUrl?: string;
  likesLabel?: string;
}

export interface OrderEnquiry {
  id: string;
  type: 'product' | 'custom' | 'contact';
  customerName: string;
  phone: string;
  email?: string;
  productName: string;
  category: CakeCategory | string;
  quantity: number;
  size: CakeSizeOption | string;
  flavour: CakeFlavour | string;
  occasion: OccasionOption | string;
  requiredDate: string;
  cakeMessage?: string;
  theme?: string;
  budget?: string;
  referenceImageName?: string;
  referenceImageDataUrl?: string;
  specialInstructions: string;
  estimatedTotal?: number;
  timestamp: string;
  status: EnquiryStatus;
}

export interface BakeryConfig {
  businessName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  instagramUsername: string;
  instagramUrl: string;
  instagramEmbedPermalink: string;
  instagramBio: string;
  googleReviewUrl: string;
  googleMapsUrl: string;
  address: string;
  cityNeighborhood: string;
  openingHours: string;
  logo: string;
  currency: string;
  currencyCode: string;
  freeDeliveryThreshold: number;
}
