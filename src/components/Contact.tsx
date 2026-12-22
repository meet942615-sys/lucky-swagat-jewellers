import { useState, type FormEvent } from 'react';
import { CheckCircle2, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  OCCASION_OPTIONS,
  type BakeryConfig,
  type OccasionOption,
  type OrderEnquiry,
} from '../types/bakery';
import {
  buildGeneralOccasionMessage,
  buildWhatsAppUrl,
  validateContactForm,
  type ValidationErrors,
} from '../utils/bakeryLogic';

interface ContactProps {
  config: BakeryConfig;
  onSubmitEnquiry: (enquiry: Omit<OrderEnquiry, 'id' | 'timestamp' | 'status'>) => void;
}

export function Contact({ config, onSubmitEnquiry }: ContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [occasion, setOccasion] = useState<OccasionOption>('Birthday');
  const [requiredDate, setRequiredDate] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors<'name' | 'phone' | 'email' | 'message'>>({});
  const [submitted, setSubmitted] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    config.whatsapp,
    buildGeneralOccasionMessage(config.businessName)
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm({ name, phone, email, message });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onSubmitEnquiry({
      type: 'contact',
      customerName: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      productName: 'General Bakery Enquiry',
      category: 'Custom Cakes',
      quantity: 1,
      size: 'To be discussed',
      flavour: 'Custom',
      occasion,
      requiredDate: requiredDate || 'Flexible',
      specialInstructions: message.trim(),
    });

    setSubmitted(true);
    setName('');
    setPhone('');
    setEmail('');
    setRequiredDate('');
    setMessage('');
  };

  return (
    <section
      id="contact-section"
      aria-labelledby="contact-heading"
      className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#E5DDD4]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Quick Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#6B2D2B] mb-2">
                Get In Touch
              </p>
              <h2 id="contact-heading" className="font-display text-3xl font-semibold text-[#1F1A17]">
                Plan Your Next Celebration
              </h2>
              <p className="mt-3 text-sm text-[#5C534D] leading-relaxed">
                Have questions about delivery zones, corporate dessert hampers, eggless recipes, or wedding tastings? Send an enquiry or reach our desk directly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <a
                href={`tel:${config.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 p-4 rounded-xl bg-white border border-[#E5DDD4] hover:border-[#6B2D2B] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#6B2D2B]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5C534D]">Call Bakery Desk</p>
                  <p className="text-sm font-semibold text-[#1F1A17]">{config.phone}</p>
                </div>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-white border border-[#E5DDD4] hover:border-[#6B2D2B] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#6B2D2B]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5C534D]">WhatsApp Orders</p>
                  <p className="text-sm font-semibold text-[#1F1A17]">Chat instantly for quotes</p>
                </div>
              </a>

              <a
                href={config.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-white border border-[#E5DDD4] hover:border-[#6B2D2B] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#6B2D2B]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5C534D]">Instagram</p>
                  <p className="text-sm font-semibold text-[#1F1A17]">@{config.instagramUsername}</p>
                </div>
              </a>

              <a
                href={config.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-white border border-[#E5DDD4] hover:border-[#6B2D2B] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#6B2D2B]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5C534D]">Google Maps</p>
                  <p className="text-sm font-semibold text-[#1F1A17]">{config.cityNeighborhood}</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5DDD4] p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-1.5">
                    Name <span className="text-[#6B2D2B]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
                  />
                  {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-1.5">
                    Phone <span className="text-[#6B2D2B]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
                  />
                  {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
                  />
                  {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="contact-occasion" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-1.5">
                    Occasion
                  </label>
                  <select
                    id="contact-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value as OccasionOption)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
                  >
                    {OCCASION_OPTIONS.map((occ) => (
                      <option key={occ} value={occ}>
                        {occ}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-date" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-1.5">
                  Required Date
                </label>
                <input
                  id="contact-date"
                  type="date"
                  value={requiredDate}
                  onChange={(e) => setRequiredDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#5C534D] mb-1.5">
                  Message <span className="text-[#6B2D2B]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you are looking for..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl text-[#1F1A17] focus:outline-none focus:border-[#6B2D2B]"
                />
                {errors.message && <p className="text-xs text-red-700 mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-xl transition-colors cursor-pointer"
              >
                Send Enquiry
              </button>

              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 p-4 rounded-xl bg-[#F2EDE7] border border-[#6B2D2B]/30 flex items-center gap-2.5 text-sm text-[#1F1A17]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#6B2D2B] shrink-0" aria-hidden="true" />
                  <span>Thank you! Your enquiry has been saved and our team will reach out shortly.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
