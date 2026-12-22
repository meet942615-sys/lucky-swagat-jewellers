import { useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, ImagePlus, MessageCircle } from 'lucide-react';
import {
  CAKE_FLAVOURS,
  CAKE_SIZE_OPTIONS,
  OCCASION_OPTIONS,
  type BakeryConfig,
  type CakeFlavour,
  type CakeSizeOption,
  type OccasionOption,
  type OrderEnquiry,
} from '../types/bakery';
import {
  buildCustomCakeMessage,
  buildWhatsAppUrl,
  validateCustomCakeForm,
  type ValidationErrors,
} from '../utils/bakeryLogic';
import { SafeImage } from './SafeImage';

interface CustomCakeFormProps {
  config: BakeryConfig;
  onSubmitCustomRequest: (enquiry: Omit<OrderEnquiry, 'id' | 'timestamp' | 'status'>) => void;
}

export function CustomCakeForm({ config, onSubmitCustomRequest }: CustomCakeFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState<OccasionOption>('Birthday');
  const [size, setSize] = useState<CakeSizeOption>('1.5 Kg');
  const [flavour, setFlavour] = useState<CakeFlavour>('Chocolate');
  const [theme, setTheme] = useState('');
  const [budget, setBudget] = useState('');
  const [requiredDate, setRequiredDate] = useState('');
  const [description, setDescription] = useState('');
  const [referenceImageName, setReferenceImageName] = useState('');
  const [referenceImagePreview, setReferenceImagePreview] = useState('');
  const [errors, setErrors] = useState<
    ValidationErrors<'name' | 'phone' | 'occasion' | 'requiredDate' | 'description'>
  >({});
  const [submittedDetails, setSubmittedDetails] = useState<{
    whatsappUrl: string;
    summary: string;
  } | null>(null);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReferenceImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReferenceImagePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCustomCakeForm({
      name,
      phone,
      occasion,
      requiredDate,
      description,
    });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const message = buildCustomCakeMessage({
      name: name.trim(),
      phone: phone.trim(),
      occasion,
      size,
      flavour,
      theme: theme.trim(),
      budget: budget.trim(),
      requiredDate,
      description: description.trim(),
    });

    onSubmitCustomRequest({
      type: 'custom',
      customerName: name.trim(),
      phone: phone.trim(),
      productName: `Custom ${occasion} Cake${theme.trim() ? ` (${theme.trim()})` : ''}`,
      category: 'Custom Cakes',
      quantity: 1,
      size,
      flavour,
      occasion,
      requiredDate,
      theme: theme.trim(),
      budget: budget.trim(),
      referenceImageName,
      referenceImageDataUrl: referenceImagePreview,
      specialInstructions: description.trim(),
    });

    setSubmittedDetails({
      whatsappUrl: buildWhatsAppUrl(config.whatsapp, message),
      summary: message,
    });

    setName('');
    setPhone('');
    setTheme('');
    setBudget('');
    setRequiredDate('');
    setDescription('');
    setReferenceImageName('');
    setReferenceImagePreview('');
  };

  return (
    <section
      id="custom-cake-section"
      aria-labelledby="custom-cake-heading"
      className="py-14 sm:py-20 bg-white border-b border-[#E5DDD4]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B] mb-2">
            Bespoke Cake Studio
          </p>
          <h2 id="custom-cake-heading" className="font-display text-3xl sm:text-4xl font-semibold text-[#1F1A17]">
            Request a Custom Cake
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C534D] leading-relaxed">
            Share your celebration theme, colour palette, flavour pairing, and inspiration photo. Our head pastry chef will review and confirm availability on WhatsApp.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-[#FAF8F5] rounded-2xl border border-[#E5DDD4] p-6 sm:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="custom-name" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2">
                Full Name <span className="text-[#6B2D2B]">*</span>
              </label>
              <input
                id="custom-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
              />
              {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="custom-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2">
                Phone / WhatsApp Number <span className="text-[#6B2D2B]">*</span>
              </label>
              <input
                id="custom-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
              />
              {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="custom-occasion" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2">
                Occasion <span className="text-[#6B2D2B]">*</span>
              </label>
              <select
                id="custom-occasion"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value as OccasionOption)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
              >
                {OCCASION_OPTIONS.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
              {errors.occasion && <p className="text-xs text-red-700 mt-1">{errors.occasion}</p>}
            </div>

            <div>
              <label htmlFor="custom-date" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2">
                Required Date <span className="text-[#6B2D2B]">*</span>
              </label>
              <input
                id="custom-date"
                type="date"
                value={requiredDate}
                onChange={(e) => setRequiredDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
              />
              {errors.requiredDate && (
                <p className="text-xs text-red-700 mt-1">{errors.requiredDate}</p>
              )}
            </div>

            <div>
              <label htmlFor="custom-size" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2">
                Cake Size
              </label>
              <select
                id="custom-size"
                value={size}
                onChange={(e) => setSize(e.target.value as CakeSizeOption)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
              >
                {CAKE_SIZE_OPTIONS.map((sz) => (
                  <option key={sz} value={sz}>
                    {sz}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="custom-flavour" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2">
                Preferred Flavour
              </label>
              <select
                id="custom-flavour"
                value={flavour}
                onChange={(e) => setFlavour(e.target.value as CakeFlavour)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
              >
                {CAKE_FLAVOURS.map((fl) => (
                  <option key={fl} value={fl}>
                    {fl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="custom-theme" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2">
                Theme / Style
              </label>
              <input
                id="custom-theme"
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder="e.g. Botanical ivory, Vintage Lambeth, Jungle"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
              />
            </div>

            <div>
              <label htmlFor="custom-budget" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2">
                Estimated Budget
              </label>
              <input
                id="custom-budget"
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder={`e.g. ${config.currency}2,500 – ${config.currency}4,000`}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="custom-description" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2">
              Design Description &amp; Dietary Notes <span className="text-[#6B2D2B]">*</span>
            </label>
            <textarea
              id="custom-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe tier count, colours, message on cake, eggless preference, or floral details..."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
            />
            {errors.description && (
              <p className="text-xs text-red-700 mt-1">{errors.description}</p>
            )}
          </div>

          <div>
            <label htmlFor="custom-ref-image" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-2">
              Reference Image Upload (Optional)
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <label
                htmlFor="custom-ref-image"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#1F1A17] bg-white border border-[#D7CCC0] hover:border-[#6B2D2B] rounded-xl cursor-pointer transition-colors"
              >
                <ImagePlus className="w-4 h-4 text-[#6B2D2B]" aria-hidden="true" />
                <span>{referenceImageName ? 'Change Image' : 'Upload Inspiration Photo'}</span>
              </label>
              <input
                id="custom-ref-image"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="sr-only"
              />
              {referenceImageName && (
                <span className="text-xs text-[#5C534D]">{referenceImageName}</span>
              )}
              {referenceImagePreview && (
                <SafeImage
                  src={referenceImagePreview}
                  alt="Uploaded custom cake reference"
                  loading="eager"
                  fallbackTitle={referenceImageName || 'Reference Photo'}
                  className="w-14 h-14 object-cover rounded-lg border border-[#E5DDD4]"
                />
              )}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#5C534D]">
              We recommend booking sculpted &amp; tiered custom cakes 48–72 hours in advance.
            </p>
            <button
              type="submit"
              className="px-6 py-3.5 text-sm font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-xl transition-colors cursor-pointer"
            >
              Request Custom Cake
            </button>
          </div>
        </form>

        {submittedDetails && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 p-6 rounded-2xl bg-[#F2EDE7] border border-[#6B2D2B]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#6B2D2B] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-base font-semibold text-[#1F1A17]">
                  Custom Cake Request Received
                </h3>
                <p className="text-xs sm:text-sm text-[#5C534D] mt-1">
                  Your brief has been logged in our bakery studio queue. Send it on WhatsApp now to share reference photos directly with our pastry chef.
                </p>
              </div>
            </div>
            <a
              href={submittedDetails.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-xl whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Continue on WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
