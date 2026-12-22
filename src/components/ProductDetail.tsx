import { lazy, Suspense, useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Box,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  MessageCircle,
  Minus,
  Plus,
} from 'lucide-react';
import type {
  BakeryConfig,
  CakeFlavour,
  CakeSizeOption,
  OrderEnquiry,
  Product,
} from '../types/bakery';
import {
  buildProductOrderMessage,
  buildWhatsAppUrl,
  calculateEstimatedPrice,
  hasValid3DModel,
  normalizeModelPath,
  validateProductOrderForm,
  type ValidationErrors,
} from '../utils/bakeryLogic';
import { SafeImage } from './SafeImage';

const Cake3DViewer = lazy(() =>
  import('./Cake3DViewer').then((mod) => ({ default: mod.Cake3DViewer }))
);

interface ProductDetailProps {
  product: Product;
  config: BakeryConfig;
  onBack: () => void;
  onLogEnquiry: (enquiry: Omit<OrderEnquiry, 'id' | 'timestamp' | 'status'>) => void;
}

export function ProductDetail({
  product,
  config,
  onBack,
  onLogEnquiry,
}: ProductDetailProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<CakeSizeOption>(
    product.availableSizes[0] ?? '1 Kg'
  );
  const [selectedFlavour, setSelectedFlavour] = useState<CakeFlavour>(
    product.availableFlavours[0] ?? 'Chocolate'
  );
  const [quantity, setQuantity] = useState(1);
  const [cakeMessage, setCakeMessage] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [errors, setErrors] = useState<
    ValidationErrors<'customerName' | 'phone' | 'deliveryDate' | 'quantity'>
  >({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [is3DViewerOpen, setIs3DViewerOpen] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedSize(product.availableSizes[0] ?? '1 Kg');
    setSelectedFlavour(product.availableFlavours[0] ?? 'Chocolate');
    setQuantity(1);
    setErrors({});
    setSubmittedUrl(null);
    setSubmittedMessage('');
    setIs3DViewerOpen(false);
  }, [product.id, product.availableSizes, product.availableFlavours]);

  const images = product.images.length > 0 ? product.images : [''];
  const has3D = hasValid3DModel(product.model3D);
  const modelPath = normalizeModelPath(product.model3D);
  const estimatedTotal = calculateEstimatedPrice(
    product.startingPrice,
    selectedSize,
    selectedFlavour,
    quantity
  );
  const viewerOrderUrl = buildWhatsAppUrl(
    config.whatsapp,
    buildProductOrderMessage({
      productName: product.name,
      size: selectedSize,
      flavour: selectedFlavour,
      quantity,
      deliveryDate: deliveryDate || 'Flexible / To be confirmed',
      cakeMessage,
      customerName,
      phone,
      specialInstructions,
    })
  );

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateProductOrderForm({
      customerName,
      phone,
      deliveryDate,
      quantity,
    });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const message = buildProductOrderMessage({
      productName: product.name,
      size: selectedSize,
      flavour: selectedFlavour,
      quantity,
      deliveryDate,
      cakeMessage,
      customerName,
      phone,
      specialInstructions,
    });

    const whatsappUrl = buildWhatsAppUrl(config.whatsapp, message);

    onLogEnquiry({
      type: 'product',
      customerName: customerName.trim(),
      phone: phone.trim(),
      productName: product.name,
      category: product.category,
      quantity,
      size: selectedSize,
      flavour: selectedFlavour,
      occasion: product.category.replace(' Cakes', ''),
      requiredDate: deliveryDate,
      cakeMessage: cakeMessage.trim(),
      specialInstructions: specialInstructions.trim(),
      estimatedTotal,
    });

    setSubmittedMessage(message);
    setSubmittedUrl(whatsappUrl);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures cleanly
    }
  };

  return (
    <section aria-labelledby="pdp-title" className="py-8 sm:py-14 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#5C534D] hover:text-[#1F1A17] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Catalogue</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Multi-Image Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#F2EDE7] border border-[#E5DDD4]">
              <SafeImage
                src={images[activeImageIdx]}
                alt={`${product.name} preview ${activeImageIdx + 1}`}
                loading="eager"
                fallbackTitle={product.name}
                className="w-full h-full object-cover"
              />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous product image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1F1A17] flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next product image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1F1A17] flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                      activeImageIdx === idx
                        ? 'border-[#6B2D2B]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Interactive 3D Cake Viewer Trigger or Clean Coming Soon Notice */}
            {has3D ? (
              <button
                type="button"
                onClick={() => setIs3DViewerOpen(true)}
                aria-label={`3D VIEW - View ${product.name} in 3D`}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-[#1F1A17] hover:bg-[#322A25] text-white transition-colors shadow-sm cursor-pointer"
              >
                <div className="flex items-center gap-3 text-left">
                  <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Box className="w-5 h-5 text-[#F6EFE6]" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-sm font-semibold tracking-wide">
                      3D VIEW
                    </span>
                    <span className="block text-xs text-[#DCD3C9]">
                      View in 3D · Rotate 360° &amp; zoom frosting details
                    </span>
                  </div>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-lg bg-[#6B2D2B] text-white shrink-0">
                  Launch 3D
                </span>
              </button>
            ) : (
              <div
                aria-label="3D view coming soon"
                className="w-full flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-[#F2EDE7] border border-[#E5DDD4] text-[#5C534D]"
              >
                <div className="flex items-center gap-2.5 text-xs font-medium">
                  <Box className="w-4 h-4 text-[#6B2D2B] shrink-0" aria-hidden="true" />
                  <span>3D view coming soon — explore high-resolution gallery above.</span>
                </div>
              </div>
            )}

            {/* Craftsmanship Notes */}
            {product.customizationNotes.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#E5DDD4] p-5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-3">
                  Bakery Craft &amp; Customization Options
                </h2>
                <ul className="space-y-2 text-sm text-[#1F1A17]">
                  {product.customizationNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <span className="text-[#6B2D2B]" aria-hidden="true">
                        ·
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Contiguous Purchase & Customization Form */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E5DDD4] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-medium text-[#5C534D]">
              <span className="uppercase tracking-wider">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>Starting from {config.currency}{product.startingPrice.toLocaleString('en-IN')}</span>
            </div>

            <h1 id="pdp-title" className="font-display text-2xl sm:text-3xl font-semibold text-[#1F1A17] mt-2">
              {product.name}
            </h1>

            <p className="mt-3 text-sm sm:text-base text-[#5C534D] leading-relaxed">
              {product.description}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Size Options */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2">
                  Cake Size
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.availableSizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      aria-pressed={selectedSize === sz}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-[#1F1A17] text-white border-[#1F1A17]'
                          : 'bg-[#FAF8F5] text-[#1F1A17] border-[#E5DDD4] hover:border-[#6B2D2B]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Flavour Options */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2">
                  Flavour
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.availableFlavours.map((fl) => (
                    <button
                      key={fl}
                      type="button"
                      onClick={() => setSelectedFlavour(fl)}
                      aria-pressed={selectedFlavour === fl}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        selectedFlavour === fl
                          ? 'bg-[#6B2D2B] text-white border-[#6B2D2B]'
                          : 'bg-[#FAF8F5] text-[#1F1A17] border-[#E5DDD4] hover:border-[#6B2D2B]'
                      }`}
                    >
                      {fl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Delivery Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2">
                    Quantity
                  </span>
                  <div className="inline-flex items-center border border-[#D7CCC0] rounded-xl bg-[#FAF8F5]">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-10 h-10 flex items-center justify-center text-[#1F1A17] hover:bg-[#F2EDE7] rounded-l-xl cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center text-sm font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-10 h-10 flex items-center justify-center text-[#1F1A17] hover:bg-[#F2EDE7] rounded-r-xl cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  {errors.quantity && (
                    <p className="text-xs text-red-700 mt-1">{errors.quantity}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="pdp-delivery-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2"
                  >
                    Delivery Date <span className="text-[#6B2D2B]">*</span>
                  </label>
                  <input
                    id="pdp-delivery-date"
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
                  />
                  {errors.deliveryDate && (
                    <p className="text-xs text-red-700 mt-1">{errors.deliveryDate}</p>
                  )}
                </div>
              </div>

              {/* Message on Cake */}
              <div>
                <label
                  htmlFor="pdp-cake-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2"
                >
                  Message on Cake (Optional)
                </label>
                <input
                  id="pdp-cake-message"
                  type="text"
                  maxLength={60}
                  value={cakeMessage}
                  onChange={(e) => setCakeMessage(e.target.value)}
                  placeholder="e.g. Happy Birthday Ananya!"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl text-[#1F1A17] placeholder:text-[#8C8178] focus:outline-none focus:border-[#6B2D2B]"
                />
              </div>

              {/* Customer Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="pdp-customer-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2"
                  >
                    Your Name <span className="text-[#6B2D2B]">*</span>
                  </label>
                  <input
                    id="pdp-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl text-[#1F1A17] placeholder:text-[#8C8178] focus:outline-none focus:border-[#6B2D2B]"
                  />
                  {errors.customerName && (
                    <p className="text-xs text-red-700 mt-1">{errors.customerName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="pdp-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2"
                  >
                    Phone / WhatsApp <span className="text-[#6B2D2B]">*</span>
                  </label>
                  <input
                    id="pdp-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl text-[#1F1A17] placeholder:text-[#8C8178] focus:outline-none focus:border-[#6B2D2B]"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-700 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Special Instructions */}
              <div>
                <label
                  htmlFor="pdp-instructions"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2"
                >
                  Special Instructions (Eggless, allergies, delivery slot)
                </label>
                <textarea
                  id="pdp-instructions"
                  rows={2}
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="Mention eggless preference, colour palette, or preferred delivery time..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl text-[#1F1A17] placeholder:text-[#8C8178] focus:outline-none focus:border-[#6B2D2B]"
                />
              </div>

              {/* Estimated Price Bar */}
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5DDD4] flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-[#5C534D] block">Estimated Total</span>
                  <span className="font-display text-2xl font-semibold text-[#1F1A17] tabular-nums">
                    {config.currency}
                    {estimatedTotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <span className="text-xs text-[#5C534D] text-right max-w-[180px]">
                  Final quote confirmed on WhatsApp after reviewing customization.
                </span>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-xl transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </button>
            </form>

            {/* Confirmation & Direct WhatsApp Launch Card */}
            {submittedUrl && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 p-5 rounded-xl bg-[#F2EDE7] border border-[#6B2D2B]/30 space-y-3"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#6B2D2B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="text-sm font-semibold text-[#1F1A17]">
                      Order Enquiry Prepared &amp; Logged
                    </h2>
                    <p className="text-xs text-[#5C534D] mt-1">
                      Tap below to send your pre-filled order directly to {config.businessName} on WhatsApp.
                    </p>
                  </div>
                </div>

                <p className="text-xs bg-white p-3 rounded-lg border border-[#E5DDD4] text-[#1F1A17]">
                  {submittedMessage}
                </p>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-lg"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open WhatsApp Chat</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#1F1A17] bg-white border border-[#D7CCC0] rounded-lg cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {is3DViewerOpen && has3D && (
        <Suspense
          fallback={
            <div
              role="dialog"
              aria-modal="true"
              className="fixed inset-0 z-50 bg-[#1F1A17]/80 flex items-center justify-center p-4"
            >
              <div className="bg-[#FAF8F5] border border-[#E5DDD4] rounded-2xl px-8 py-6 text-center shadow-xl">
                <p className="font-display text-lg font-semibold text-[#1F1A17]">
                  Loading 3D Cake...
                </p>
              </div>
            </div>
          }
        >
          <Cake3DViewer
            cakeModel={modelPath}
            productName={product.name}
            startingPrice={product.startingPrice}
            currency={config.currency}
            fallbackImage={images[0]}
            whatsappUrl={viewerOrderUrl}
            onClose={() => setIs3DViewerOpen(false)}
          />
        </Suspense>
      )}
    </section>
  );
}
