import type { BakeryConfig } from '../types/bakery';

/**
 * CENTRAL BAKERY CONFIGURATION
 * -------------------------------------------------------------------------
 * Edit the values below to rebrand this website for any local bakery client.
 * These defaults are also editable at runtime inside the Owner Dashboard
 * (Settings tab) and persisted via the repository layer.
 */
export const DEFAULT_BAKERY_CONFIG: BakeryConfig = {
  businessName: 'CAKE STORIES',
  tagline: 'Made With Love. Baked For Your Moments.',
  phone: '+91 98765 43210',
  // Enter country code + digits without '+' or spaces for wa.me links
  whatsapp: '919876543210',
  email: 'hello@cakestoriesbakery.example',
  instagramUsername: 'bakery_instagram',
  instagramUrl: 'https://www.instagram.com/bakery_instagram/',
  /**
   * Optional: Paste an official public Instagram post/reel permalink
   * (e.g. "https://www.instagram.com/p/XXXXXXXXX/") to render Instagram's
   * official embed blockquote. Leave empty to display the transparent
   * curated profile card + official Instagram link fallback.
   */
  instagramEmbedPermalink: '',
  instagramBio:
    'Small-batch celebration cakes, Belgian chocolate entremets & bespoke floral buttercream crafted fresh every morning.',
  googleReviewUrl: 'https://g.page/r/your-bakery-review-link/review',
  googleMapsUrl: 'https://maps.google.com/?q=14+Rosewood+Avenue+Indiranagar+Bengaluru',
  address: '14 Rosewood Avenue, 100 Feet Road, Indiranagar, Bengaluru 560038',
  cityNeighborhood: 'Indiranagar, Bengaluru',
  openingHours: 'Daily · 9:00 AM – 9:30 PM',
  logo: 'CAKE STORIES',
  currency: '₹',
  currencyCode: 'INR',
  freeDeliveryThreshold: 999,
};
