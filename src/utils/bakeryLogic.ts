import type {
  CakeCategory,
  CakeFlavour,
  CakeSizeOption,
  OccasionOption,
  Product,
  SortOption,
} from '../types/bakery';

const SIZE_MULTIPLIERS: Record<CakeSizeOption, number> = {
  '0.5 Kg': 1,
  '1 Kg': 1.85,
  '1.5 Kg': 2.65,
  '2 Kg': 3.45,
  '3 Kg+': 5.0,
};

const FLAVOUR_SURCHARGES: Record<CakeFlavour, number> = {
  Chocolate: 100,
  'Red Velvet': 150,
  Vanilla: 0,
  Butterscotch: 50,
  'Black Forest': 100,
  Pineapple: 0,
  Custom: 250,
};

export function calculateEstimatedPrice(
  startingPrice: number,
  size: CakeSizeOption,
  flavour: CakeFlavour,
  quantity: number
): number {
  const safeBase = Math.max(0, startingPrice);
  const safeQty = Math.max(1, Math.floor(quantity || 1));
  const multiplier = SIZE_MULTIPLIERS[size] ?? 1;
  const flavourAddon = FLAVOUR_SURCHARGES[flavour] ?? 0;
  const unitPrice = Math.round((safeBase * multiplier + flavourAddon) / 10) * 10;
  return unitPrice * safeQty;
}

export function getCategoriesForOccasion(occasion: OccasionOption): CakeCategory[] {
  switch (occasion) {
    case 'Birthday':
      return ['Birthday Cakes', 'Theme Cakes', 'Chocolate Cakes', 'Cupcakes'];
    case 'Engagement':
      return ['Engagement Cakes', 'Fondant Cakes', 'Custom Cakes'];
    case 'Anniversary':
      return ['Anniversary Cakes', 'Chocolate Cakes', 'Custom Cakes'];
    case 'Wedding':
      return ['Wedding Cakes', 'Fondant Cakes', 'Custom Cakes'];
    case 'Baby Shower':
      return ['Baby Shower', 'Cupcakes', 'Theme Cakes'];
    case 'Party':
      return ['Brownies', 'Cupcakes', 'Pastries', 'Chocolate Cakes'];
    case 'Other':
    default:
      return ['Custom Cakes', 'Pastries', 'Brownies'];
  }
}

export function filterAndSortProducts(
  products: Product[],
  options: {
    search?: string;
    category?: CakeCategory | 'All';
    categories?: CakeCategory[];
    sort?: SortOption;
  }
): Product[] {
  const query = (options.search ?? '').trim().toLowerCase();
  const category = options.category ?? 'All';
  const categorySet = options.categories && options.categories.length > 0 ? new Set(options.categories) : null;
  const sort = options.sort ?? 'popular';

  const filtered = products.filter((product) => {
    const matchesCategory =
      category !== 'All'
        ? product.category === category
        : categorySet
          ? categorySet.has(product.category)
          : true;

    if (!matchesCategory) return false;
    if (!query) return true;

    const haystack = [
      product.name,
      product.category,
      product.shortDescription,
      product.description,
      ...product.availableFlavours,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });

  const sorted = [...filtered];
  switch (sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.startingPrice - b.startingPrice);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.startingPrice - a.startingPrice);
      break;
    case 'newest':
      sorted.sort((a, b) => {
        if (Boolean(b.isNewArrival) !== Boolean(a.isNewArrival)) {
          return b.isNewArrival ? 1 : -1;
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
      break;
    case 'popular':
    default:
      sorted.sort((a, b) => b.popularityScore - a.popularityScore);
      break;
  }

  return sorted;
}

export function sanitizeWhatsAppNumber(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductOrderMessage(params: {
  productName: string;
  size: string;
  flavour: string;
  quantity: number;
  deliveryDate: string;
  cakeMessage?: string;
  customerName?: string;
  phone?: string;
  specialInstructions?: string;
}): string {
  const parts = [
    `Hi, I want to order ${params.productName}.`,
    `Size: ${params.size}.`,
    `Flavour: ${params.flavour}.`,
    `Quantity: ${params.quantity}.`,
    `Delivery Date: ${params.deliveryDate}.`,
  ];
  if (params.cakeMessage?.trim()) {
    parts.push(`Message on Cake: "${params.cakeMessage.trim()}".`);
  }
  if (params.customerName?.trim()) {
    parts.push(`Name: ${params.customerName.trim()}.`);
  }
  if (params.phone?.trim()) {
    parts.push(`Phone: ${params.phone.trim()}.`);
  }
  if (params.specialInstructions?.trim()) {
    parts.push(`Special Instructions: ${params.specialInstructions.trim()}.`);
  }
  return parts.join(' ');
}

export function buildCustomCakeMessage(params: {
  name: string;
  phone: string;
  occasion: string;
  size: string;
  flavour: string;
  theme?: string;
  budget?: string;
  requiredDate: string;
  description: string;
}): string {
  const parts = [
    `Hi, I want a custom cake from your bakery.`,
    `Name: ${params.name}.`,
    `Phone: ${params.phone}.`,
    `Occasion: ${params.occasion}.`,
    `Size: ${params.size}.`,
    `Flavour: ${params.flavour}.`,
    `Required Date: ${params.requiredDate}.`,
  ];
  if (params.theme?.trim()) {
    parts.push(`Theme: ${params.theme.trim()}.`);
  }
  if (params.budget?.trim()) {
    parts.push(`Budget: ${params.budget.trim()}.`);
  }
  if (params.description.trim()) {
    parts.push(`Details: ${params.description.trim()}`);
  }
  return parts.join(' ');
}

export function buildGeneralOccasionMessage(bakeryName: string, subject?: string): string {
  if (subject && subject.trim()) {
    return `Hi ${bakeryName}, I found your bakery website and I'm interested in ordering a ${subject.trim()}.`;
  }
  return `Hi ${bakeryName}, I found your bakery website and would like to enquire about a cake order.`;
}

export type ValidationErrors<T extends string> = Partial<Record<T, string>>;

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function validateProductOrderForm(data: {
  customerName: string;
  phone: string;
  deliveryDate: string;
  quantity: number;
}): ValidationErrors<'customerName' | 'phone' | 'deliveryDate' | 'quantity'> {
  const errors: ValidationErrors<'customerName' | 'phone' | 'deliveryDate' | 'quantity'> = {};
  if (!data.customerName.trim() || data.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name.';
  }
  if (!isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  if (!data.deliveryDate.trim()) {
    errors.deliveryDate = 'Please select a delivery date.';
  }
  if (!Number.isFinite(data.quantity) || data.quantity < 1) {
    errors.quantity = 'Quantity must be at least 1.';
  }
  return errors;
}

export function validateCustomCakeForm(data: {
  name: string;
  phone: string;
  occasion: string;
  requiredDate: string;
  description: string;
}): ValidationErrors<'name' | 'phone' | 'occasion' | 'requiredDate' | 'description'> {
  const errors: ValidationErrors<'name' | 'phone' | 'occasion' | 'requiredDate' | 'description'> = {};
  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid contact number.';
  }
  if (!data.occasion.trim()) {
    errors.occasion = 'Please select an occasion.';
  }
  if (!data.requiredDate.trim()) {
    errors.requiredDate = 'Please choose the required delivery date.';
  }
  if (!data.description.trim() || data.description.trim().length < 10) {
    errors.description = 'Please describe your cake idea (at least 10 characters).';
  }
  return errors;
}

export function validateContactForm(data: {
  name: string;
  phone: string;
  email: string;
  message: string;
}): ValidationErrors<'name' | 'phone' | 'email' | 'message'> {
  const errors: ValidationErrors<'name' | 'phone' | 'email' | 'message'> = {};
  if (!data.name.trim()) {
    errors.name = 'Name is required.';
  }
  if (!isValidPhone(data.phone)) {
    errors.phone = 'Enter a valid phone number.';
  }
  if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!data.message.trim() || data.message.trim().length < 6) {
    errors.message = 'Please enter your enquiry message.';
  }
  return errors;
}

export function normalizeModelPath(model3D?: string | null): string {
  if (!model3D) return '';
  return model3D.trim().replace(/\\/g, '/');
}

export function hasValid3DModel(model3D?: string | null): boolean {
  const normalized = normalizeModelPath(model3D);
  if (!normalized) return false;
  return /\.(glb|gltf)(\?.*)?$/i.test(normalized) || normalized.startsWith('data:model/') || normalized.startsWith('blob:');
}

