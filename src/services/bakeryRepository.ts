import { DEFAULT_BAKERY_CONFIG } from '../config/bakeryConfig';
import {
  BAKERY_IMAGES,
  SAMPLE_INITIAL_ENQUIRIES,
  SAMPLE_OFFERS,
  SAMPLE_PRODUCTS,
  SAMPLE_REVIEWS,
} from '../data/sampleBakeryData';
import type {
  BakeryConfig,
  CustomerReview,
  OrderEnquiry,
  Product,
  SpecialOffer,
} from '../types/bakery';

export interface BakeryAppState {
  config: BakeryConfig;
  products: Product[];
  offers: SpecialOffer[];
  reviews: CustomerReview[];
  enquiries: OrderEnquiry[];
}

export interface BakeryRepository {
  loadState(): BakeryAppState;
  saveState(state: BakeryAppState): void;
  resetDemoState(): BakeryAppState;
}

const STORAGE_KEY = 'cake_stories_bakery_state_v1';

const LEGACY_IMAGE_MAP: Record<string, string> = {
  '/src/assets/images/hero_signature_cake_1796016441773.jpg': BAKERY_IMAGES.hero,
  '/src/assets/images/product_chocolate_truffle_1796016442911.jpg': BAKERY_IMAGES.chocTruffle,
  '/src/assets/images/product_red_velvet_berry_1796016442606.jpg': BAKERY_IMAGES.redVelvet,
  '/src/assets/images/product_wedding_floral_1796016443300.jpg': BAKERY_IMAGES.weddingFloral,
  '/src/assets/images/product_cupcakes_brownies_1796016443448.jpg': BAKERY_IMAGES.cupcakesBrownies,
  '/src/assets/images/bakery_kitchen_craft_1796016444428.jpg': BAKERY_IMAGES.kitchenCraft,
};

function sanitizeProduct(product: Product, defaultsById: Map<string, Product>): Product {
  const defaultProduct = defaultsById.get(product.id);
  const rawImages = Array.isArray(product.images) ? product.images : [];
  const cleanedImages = rawImages
    .map((img) => {
      if (typeof img !== 'string') return '';
      const trimmed = img.trim();
      return LEGACY_IMAGE_MAP[trimmed] ?? trimmed;
    })
    .filter((img) => img.length > 0);

  const safeImages =
    cleanedImages.length > 0
      ? cleanedImages
      : defaultProduct?.images ?? [BAKERY_IMAGES.hero];

  return {
    ...product,
    images: safeImages,
    model3D: product.model3D !== undefined ? product.model3D : defaultProduct?.model3D,
  };
}

export function getInitialState(): BakeryAppState {
  return {
    config: { ...DEFAULT_BAKERY_CONFIG },
    products: SAMPLE_PRODUCTS.map((p) => ({ ...p })),
    offers: SAMPLE_OFFERS.map((o) => ({ ...o })),
    reviews: SAMPLE_REVIEWS.map((r) => ({ ...r })),
    enquiries: SAMPLE_INITIAL_ENQUIRIES.map((e) => ({ ...e })),
  };
}

/**
 * LocalStorage-backed repository for immediate offline-safe client demo.
 * Swap or wrap this with `firebaseAdapter.ts` when connecting Cloud Firestore.
 */
export const localBakeryRepository: BakeryRepository = {
  loadState(): BakeryAppState {
    if (typeof window === 'undefined') {
      return getInitialState();
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return getInitialState();
      }
      const parsed = JSON.parse(raw) as Partial<BakeryAppState>;
      const defaults = getInitialState();
      const defaultsById = new Map(defaults.products.map((p) => [p.id, p]));
      const loadedProducts =
        Array.isArray(parsed.products) && parsed.products.length > 0
          ? parsed.products.map((p) => sanitizeProduct(p, defaultsById))
          : defaults.products;

      return {
        config: { ...defaults.config, ...(parsed.config ?? {}) },
        products: loadedProducts,
        offers: Array.isArray(parsed.offers) ? parsed.offers : defaults.offers,
        reviews: Array.isArray(parsed.reviews) ? parsed.reviews : defaults.reviews,
        enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : defaults.enquiries,
      };
    } catch {
      return getInitialState();
    }
  },

  saveState(state: BakeryAppState): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  },

  resetDemoState(): BakeryAppState {
    const fresh = getInitialState();
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
    }
    return fresh;
  },
};
