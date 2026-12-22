/**
 * FIREBASE FIRESTORE INTEGRATION ADAPTER (READY TO CONNECT)
 * -----------------------------------------------------------------------------
 * This module defines the exact Firestore collection contract expected by the
 * CAKE STORIES storefront and Admin Dashboard so you can connect Firebase
 * without rewriting UI components.
 *
 * Suggested Firestore Collections:
 * - `settings/bakeryConfig`   -> BakeryConfig document (public read, admin write)
 * - `products/{productId}`    -> Product documents (public read, admin write)
 * - `offers/{offerId}`        -> SpecialOffer documents (public read, admin write)
 * - `reviews/{reviewId}`      -> CustomerReview documents (public read, admin write)
 * - `enquiries/{enquiryId}`   -> OrderEnquiry documents (public create, admin read/update)
 *
 * Security Reminder:
 * Never commit private service account keys in frontend code. Use Firebase Web
 * SDK config via VITE_FIREBASE_* environment variables and enforce Firebase Auth
 * custom claims or admin email checks in `firestore.rules`.
 */

export const FIRESTORE_COLLECTIONS = {
  configDocPath: 'settings/bakeryConfig',
  products: 'products',
  offers: 'offers',
  reviews: 'reviews',
  enquiries: 'enquiries',
} as const;

export function isFirebaseConfigured(): boolean {
  if (typeof import.meta === 'undefined') return false;
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return Boolean(env?.VITE_FIREBASE_API_KEY && env?.VITE_FIREBASE_PROJECT_ID);
}
