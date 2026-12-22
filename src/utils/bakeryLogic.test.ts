import test from 'node:test';
import assert from 'node:assert/strict';
import type { Product } from '../types/bakery';
import {
  buildCustomCakeMessage,
  buildProductOrderMessage,
  buildWhatsAppUrl,
  calculateEstimatedPrice,
  filterAndSortProducts,
  getCategoriesForOccasion,
  hasValid3DModel,
  normalizeModelPath,
  validateContactForm,
  validateCustomCakeForm,
  validateProductOrderForm,
} from './bakeryLogic';

const TEST_PRODUCTS: Product[] = [
  {
    id: 'prod-belgian-truffle',
    slug: 'belgian-dark-chocolate-truffle',
    name: 'Belgian Dark Chocolate Truffle',
    category: 'Chocolate Cakes',
    shortDescription: '54% Callebaut dark ganache.',
    description: 'Single-origin Belgian couverture chocolate cake.',
    startingPrice: 950,
    images: ['/test/choc.jpg'],
    availableSizes: ['0.5 Kg', '1 Kg'],
    availableFlavours: ['Chocolate', 'Custom'],
    customizationNotes: ['Eggless option available'],
    isBestSeller: true,
    popularityScore: 99,
    createdAt: '2026-10-12',
    egglessAvailable: true,
    model3D: '/models/chocolate-truffle.glb',
  },
  {
    id: 'prod-red-velvet-berry',
    slug: 'berry-mascarpone-red-velvet',
    name: 'Berry Mascarpone Red Velvet',
    category: 'Anniversary Cakes',
    shortDescription: 'Crimson cocoa velvet sponge.',
    description: 'Layered with whipped mascarpone cream.',
    startingPrice: 1050,
    images: ['/test/red-velvet.jpg'],
    availableSizes: ['0.5 Kg', '1 Kg'],
    availableFlavours: ['Red Velvet', 'Vanilla'],
    customizationNotes: ['100% eggless option'],
    isBestSeller: true,
    popularityScore: 95,
    createdAt: '2026-10-28',
    egglessAvailable: true,
    model3D: '/models/red-velvet.glb',
  },
  {
    id: 'prod-cupcakes',
    slug: 'salted-caramel-vanilla-cupcake-box',
    name: 'Salted Caramel Cupcakes',
    category: 'Cupcakes',
    shortDescription: 'Six hand-swirled buttercream cupcakes.',
    description: 'Freshly baked vanilla bean cupcakes.',
    startingPrice: 540,
    images: ['/test/cupcakes.jpg'],
    availableSizes: ['0.5 Kg', '1 Kg'],
    availableFlavours: ['Vanilla', 'Butterscotch'],
    customizationNotes: ['Box of 6'],
    isNewArrival: true,
    popularityScore: 90,
    createdAt: '2026-11-10',
    egglessAvailable: true,
  },
];

test('calculateEstimatedPrice scales by size, flavour surcharge, and quantity', () => {
  const priceSmallVanilla = calculateEstimatedPrice(800, '0.5 Kg', 'Vanilla', 1);
  assert.equal(priceSmallVanilla, 800);

  const priceOneKgChocolateQty2 = calculateEstimatedPrice(800, '1 Kg', 'Chocolate', 2);
  // 800 * 1.85 = 1480 + 100 = 1580 per cake * 2 = 3160
  assert.equal(priceOneKgChocolateQty2, 3160);
});

test('getCategoriesForOccasion maps occasions to relevant categories', () => {
  assert.deepEqual(getCategoriesForOccasion('Birthday'), [
    'Birthday Cakes',
    'Theme Cakes',
    'Chocolate Cakes',
    'Cupcakes',
  ]);
  assert.ok(getCategoriesForOccasion('Wedding').includes('Wedding Cakes'));
});

test('filterAndSortProducts filters by category/search and sorts correctly', () => {
  const choc = filterAndSortProducts(TEST_PRODUCTS, {
    category: 'Chocolate Cakes',
    sort: 'price-asc',
  });
  assert.ok(choc.length >= 1);
  assert.ok(choc.every((p) => p.category === 'Chocolate Cakes'));

  const searched = filterAndSortProducts(TEST_PRODUCTS, {
    search: 'velvet',
    sort: 'popular',
  });
  assert.ok(searched.some((p) => p.name.toLowerCase().includes('velvet')));

  const sortedAsc = filterAndSortProducts(TEST_PRODUCTS, { sort: 'price-asc' });
  for (let i = 1; i < sortedAsc.length; i++) {
    assert.ok(sortedAsc[i].startingPrice >= sortedAsc[i - 1].startingPrice);
  }
});

test('WhatsApp message builders encode required order context', () => {
  const msg = buildProductOrderMessage({
    productName: 'Belgian Chocolate Truffle',
    size: '1 Kg',
    flavour: 'Chocolate',
    quantity: 1,
    deliveryDate: '2026-12-10',
    cakeMessage: 'Happy Birthday',
  });
  assert.ok(msg.includes('Belgian Chocolate Truffle'));
  assert.ok(msg.includes('Size: 1 Kg'));
  assert.ok(msg.includes('Flavour: Chocolate'));
  assert.ok(msg.includes('Delivery Date: 2026-12-10'));

  const url = buildWhatsAppUrl('+91 98765 43210', msg);
  assert.ok(url.startsWith('https://wa.me/919876543210?text='));

  const customMsg = buildCustomCakeMessage({
    name: 'Ananya',
    phone: '9876543210',
    occasion: 'Wedding',
    size: '3 Kg+',
    flavour: 'Red Velvet',
    requiredDate: '2026-12-20',
    description: 'Two tier floral ivory cake',
  });
  assert.ok(customMsg.includes('Ananya'));
  assert.ok(customMsg.includes('Wedding'));
});

test('form validators reject invalid inputs and pass valid ones', () => {
  const orderErrors = validateProductOrderForm({
    customerName: '',
    phone: '123',
    deliveryDate: '',
    quantity: 0,
  });
  assert.ok(orderErrors.customerName);
  assert.ok(orderErrors.phone);
  assert.ok(orderErrors.deliveryDate);
  assert.ok(orderErrors.quantity);

  const validOrder = validateProductOrderForm({
    customerName: 'Riya Sharma',
    phone: '9876543210',
    deliveryDate: '2026-12-05',
    quantity: 1,
  });
  assert.deepEqual(validOrder, {});

  const customErrors = validateCustomCakeForm({
    name: 'A',
    phone: 'abc',
    occasion: '',
    requiredDate: '',
    description: 'short',
  });
  assert.ok(customErrors.name);
  assert.ok(customErrors.phone);
  assert.ok(customErrors.occasion);
  assert.ok(customErrors.requiredDate);
  assert.ok(customErrors.description);

  const contactErrors = validateContactForm({
    name: '',
    phone: '9876543210',
    email: 'bad-email',
    message: 'hi',
  });
  assert.ok(contactErrors.name);
  assert.ok(contactErrors.email);
  assert.ok(contactErrors.message);
});

test('3D model path normalization and validation handles valid and invalid paths', () => {
  assert.equal(hasValid3DModel('/models/chocolate-truffle.glb'), true);
  assert.equal(hasValid3DModel(' /models/cake.GLTF?v=2 '), true);
  assert.equal(hasValid3DModel(''), false);
  assert.equal(hasValid3DModel(undefined), false);
  assert.equal(hasValid3DModel('/images/cake.jpg'), false);
  assert.equal(normalizeModelPath('\\models\\chocolate-truffle.glb'), '/models/chocolate-truffle.glb');
});
