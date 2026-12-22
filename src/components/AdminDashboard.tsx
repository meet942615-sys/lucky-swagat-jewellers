import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  MessageCircle,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { BAKERY_IMAGES } from '../data/sampleBakeryData';
import {
  CAKE_CATEGORIES,
  ENQUIRY_STATUSES,
  type BakeryConfig,
  type CakeCategory,
  type CustomerReview,
  type EnquiryStatus,
  type OrderEnquiry,
  type Product,
  type SpecialOffer,
} from '../types/bakery';
import { buildWhatsAppUrl } from '../utils/bakeryLogic';

type AdminTab =
  | 'overview'
  | 'products'
  | 'orders'
  | 'offers'
  | 'customers'
  | 'reviews'
  | 'settings';

interface AdminDashboardProps {
  config: BakeryConfig;
  products: Product[];
  enquiries: OrderEnquiry[];
  offers: SpecialOffer[];
  reviews: CustomerReview[];
  onUpdateConfig: (next: BakeryConfig) => void;
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateEnquiryStatus: (id: string, status: EnquiryStatus) => void;
  onAddOffer: (offer: SpecialOffer) => void;
  onToggleOffer: (id: string) => void;
  onDeleteOffer: (id: string) => void;
  onAddReview: (review: CustomerReview) => void;
  onDeleteReview: (id: string) => void;
  onResetDemo: () => void;
  onExitDashboard: () => void;
}

export function AdminDashboard({
  config,
  products,
  enquiries,
  offers,
  reviews,
  onUpdateConfig,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdateEnquiryStatus,
  onAddOffer,
  onToggleOffer,
  onDeleteOffer,
  onAddReview,
  onDeleteReview,
  onResetDemo,
  onExitDashboard,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [statusFilter, setStatusFilter] = useState<EnquiryStatus | 'All'>('All');

  // New Product Form State
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<CakeCategory>('Birthday Cakes');
  const [newProdPrice, setNewProdPrice] = useState('950');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImg, setNewProdImg] = useState(BAKERY_IMAGES.hero);
  const [newProdModel3D, setNewProdModel3D] = useState('');

  // New Offer Form State
  const [newOfferTitle, setNewOfferTitle] = useState('');
  const [newOfferDesc, setNewOfferDesc] = useState('');
  const [newOfferValidity, setNewOfferValidity] = useState('');

  // New Review Form State
  const [newRevName, setNewRevName] = useState('');
  const [newRevOccasion, setNewRevOccasion] = useState('Birthday');
  const [newRevComment, setNewRevComment] = useState('');

  // Settings local draft
  const [draftConfig, setDraftConfig] = useState<BakeryConfig>(config);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const uniqueCustomers = Array.from(
    enquiries.reduce((map, enq) => {
      const key = enq.phone || enq.customerName;
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
        existing.lastOccasion = enq.occasion;
      } else {
        map.set(key, {
          name: enq.customerName,
          phone: enq.phone,
          email: enq.email,
          count: 1,
          lastOccasion: enq.occasion,
        });
      }
      return map;
    }, new Map<string, { name: string; phone: string; email?: string; count: number; lastOccasion: string }>())
  ).map(([, val]) => val);

  const filteredEnquiries =
    statusFilter === 'All'
      ? enquiries
      : enquiries.filter((e) => e.status === statusFilter);

  const handleCreateProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;
    const priceNum = Math.max(100, Number(newProdPrice) || 850);
    const created: Product = {
      id: `prod-${Date.now()}`,
      slug: newProdName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: newProdName.trim(),
      category: newProdCategory,
      shortDescription: newProdDesc.trim() || 'Handcrafted fresh daily by our pastry team.',
      description: newProdDesc.trim() || 'Handcrafted fresh daily by our pastry team with finest ingredients.',
      startingPrice: priceNum,
      images: [newProdImg || BAKERY_IMAGES.hero],
      availableSizes: ['0.5 Kg', '1 Kg', '1.5 Kg', '2 Kg'],
      availableFlavours: ['Chocolate', 'Vanilla', 'Red Velvet', 'Butterscotch'],
      customizationNotes: ['Eggless option available', 'Hand-piped message included'],
      isNewArrival: true,
      popularityScore: 85,
      createdAt: new Date().toISOString().slice(0, 10),
      egglessAvailable: true,
      model3D: newProdModel3D.trim() || undefined,
    };
    onAddProduct(created);
    setNewProdName('');
    setNewProdDesc('');
    setNewProdModel3D('');
  };

  const handleCreateOffer = (e: FormEvent) => {
    e.preventDefault();
    if (!newOfferTitle.trim()) return;
    onAddOffer({
      id: `offer-${Date.now()}`,
      title: newOfferTitle.trim(),
      description: newOfferDesc.trim() || 'Applicable on select pre-ordered cakes.',
      validity: newOfferValidity.trim() || 'Limited time offer',
      ctaLabel: 'Claim Offer',
      active: true,
    });
    setNewOfferTitle('');
    setNewOfferDesc('');
    setNewOfferValidity('');
  };

  const handleCreateReview = (e: FormEvent) => {
    e.preventDefault();
    if (!newRevName.trim() || !newRevComment.trim()) return;
    onAddReview({
      id: `rev-${Date.now()}`,
      customerName: newRevName.trim(),
      rating: 5,
      comment: newRevComment.trim(),
      occasion: newRevOccasion.trim() || 'Celebration',
      dateLabel: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      isSampleDemo: false,
    });
    setNewRevName('');
    setNewRevComment('');
  };

  const handleSaveSettings = (e: FormEvent) => {
    e.preventDefault();
    onUpdateConfig(draftConfig);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2500);
  };

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'products', label: 'Products' },
    { id: 'orders', label: 'Orders & Enquiries' },
    { id: 'offers', label: 'Offers' },
    { id: 'customers', label: 'Customers' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'settings', label: 'Settings' },
  ];

  return (
    <section aria-labelledby="admin-heading" className="py-10 sm:py-14 bg-[#FAF8F5] min-h-[75vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5DDD4]">
          <div>
            <button
              type="button"
              onClick={onExitDashboard}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B2D2B] hover:underline mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Return to Storefront</span>
            </button>
            <h1 id="admin-heading" className="font-display text-3xl font-semibold text-[#1F1A17]">
              {config.businessName} · Owner Dashboard
            </h1>
            <p className="text-xs text-[#5C534D] mt-1">
              Manage catalogue, orders, enquiries, offers, and central brand configuration. Changes persist locally and follow the Firebase Firestore schema.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onResetDemo();
              setDraftConfig(config);
            }}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#5C534D] bg-white border border-[#D7CCC0] hover:text-[#1F1A17] rounded-xl cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Demo Data</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div role="tablist" aria-label="Dashboard sections" className="flex items-center gap-2 overflow-x-auto pb-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#6B2D2B] text-white border-[#6B2D2B]'
                  : 'bg-white text-[#5C534D] border-[#E5DDD4] hover:text-[#1F1A17]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl border border-[#E5DDD4] p-5">
                <p className="text-xs text-[#5C534D]">Catalogue Items</p>
                <p className="font-display text-3xl font-semibold text-[#1F1A17] mt-1 tabular-nums">
                  {products.length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-[#E5DDD4] p-5">
                <p className="text-xs text-[#5C534D]">New Enquiries</p>
                <p className="font-display text-3xl font-semibold text-[#6B2D2B] mt-1 tabular-nums">
                  {enquiries.filter((e) => e.status === 'New').length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-[#E5DDD4] p-5">
                <p className="text-xs text-[#5C534D]">Confirmed Orders</p>
                <p className="font-display text-3xl font-semibold text-[#1F1A17] mt-1 tabular-nums">
                  {enquiries.filter((e) => e.status === 'Confirmed').length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-[#E5DDD4] p-5">
                <p className="text-xs text-[#5C534D]">Active Offers</p>
                <p className="font-display text-3xl font-semibold text-[#1F1A17] mt-1 tabular-nums">
                  {offers.filter((o) => o.active).length}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E5DDD4] p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-semibold text-[#1F1A17]">
                  Recent Enquiries &amp; Custom Requests
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className="text-xs font-semibold text-[#6B2D2B] hover:underline cursor-pointer"
                >
                  Manage All
                </button>
              </div>

              <div className="divide-y divide-[#F2EDE7]">
                {enquiries.slice(0, 5).map((enq) => (
                  <div key={enq.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#1F1A17]">
                        {enq.customerName} · {enq.productName}
                      </p>
                      <p className="text-xs text-[#5C534D]">
                        {enq.occasion} · {enq.size} · {enq.flavour} · Required: {enq.requiredDate}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#6B2D2B] whitespace-nowrap">
                      {enq.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="space-y-8">
            <form
              onSubmit={handleCreateProduct}
              className="bg-white rounded-2xl border border-[#E5DDD4] p-6 space-y-4"
            >
              <h2 className="font-display text-xl font-semibold text-[#1F1A17]">
                Add New Bakery Product
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="admin-prod-name" className="block text-xs font-semibold text-[#5C534D] mb-1">
                    Product Name
                  </label>
                  <input
                    id="admin-prod-name"
                    type="text"
                    required
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="e.g. Pistachio Rose Tres Leches"
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                  />
                </div>
                <div>
                  <label htmlFor="admin-prod-cat" className="block text-xs font-semibold text-[#5C534D] mb-1">
                    Category
                  </label>
                  <select
                    id="admin-prod-cat"
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value as CakeCategory)}
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                  >
                    {CAKE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="admin-prod-price" className="block text-xs font-semibold text-[#5C534D] mb-1">
                    Starting Price ({config.currency})
                  </label>
                  <input
                    id="admin-prod-price"
                    type="number"
                    min="100"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="admin-prod-img" className="block text-xs font-semibold text-[#5C534D] mb-1">
                    Product Image
                  </label>
                  <select
                    id="admin-prod-img"
                    value={newProdImg}
                    onChange={(e) => setNewProdImg(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                  >
                    <option value={BAKERY_IMAGES.hero}>Signature Fig Cake</option>
                    <option value={BAKERY_IMAGES.chocTruffle}>Belgian Truffle</option>
                    <option value={BAKERY_IMAGES.redVelvet}>Red Velvet Berry</option>
                    <option value={BAKERY_IMAGES.weddingFloral}>Ivory Wedding Tier</option>
                    <option value={BAKERY_IMAGES.cupcakesBrownies}>Cupcakes &amp; Brownies</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="admin-prod-desc" className="block text-xs font-semibold text-[#5C534D] mb-1">
                    Short Description
                  </label>
                  <input
                    id="admin-prod-desc"
                    type="text"
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    placeholder="Describe sponge, frosting, and tasting notes..."
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                  />
                </div>
                <div>
                  <label htmlFor="admin-prod-model3d" className="block text-xs font-semibold text-[#5C534D] mb-1">
                    3D Model Path (.glb / .gltf, Optional)
                  </label>
                  <input
                    id="admin-prod-model3d"
                    type="text"
                    value={newProdModel3D}
                    onChange={(e) => setNewProdModel3D(e.target.value)}
                    placeholder="/models/chocolate-truffle.glb"
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-xl cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Product</span>
              </button>
            </form>

            <div className="bg-white rounded-2xl border border-[#E5DDD4] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#FAF8F5] border-b border-[#E5DDD4] text-xs uppercase tracking-wider text-[#5C534D]">
                    <tr>
                      <th className="px-5 py-3.5">Product</th>
                      <th className="px-5 py-3.5">Category</th>
                      <th className="px-5 py-3.5">Starting Price</th>
                      <th className="px-5 py-3.5">3D Model (.glb)</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2EDE7]">
                    {products.map((prod) => (
                      <tr key={prod.id}>
                        <td className="px-5 py-3.5 font-medium text-[#1F1A17]">{prod.name}</td>
                        <td className="px-5 py-3.5 text-[#5C534D]">{prod.category}</td>
                        <td className="px-5 py-3.5">
                          <label htmlFor={`price-${prod.id}`} className="sr-only">
                            Price for {prod.name}
                          </label>
                          <input
                            id={`price-${prod.id}`}
                            type="number"
                            min="50"
                            value={prod.startingPrice}
                            onChange={(e) =>
                              onUpdateProduct({
                                ...prod,
                                startingPrice: Math.max(50, Number(e.target.value) || 0),
                              })
                            }
                            className="w-28 px-2.5 py-1 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-lg tabular-nums"
                          />
                        </td>
                        <td className="px-5 py-3.5">
                          <label htmlFor={`model3d-${prod.id}`} className="sr-only">
                            3D Model path for {prod.name}
                          </label>
                          <input
                            id={`model3d-${prod.id}`}
                            type="text"
                            value={prod.model3D ?? ''}
                            placeholder="None (coming soon)"
                            onChange={(e) =>
                              onUpdateProduct({
                                ...prod,
                                model3D: e.target.value.trim() || undefined,
                              })
                            }
                            className="w-48 px-2.5 py-1 text-xs bg-[#FAF8F5] border border-[#D7CCC0] rounded-lg"
                          />
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => onDeleteProduct(prod.id)}
                            aria-label={`Delete ${prod.name}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ORDERS & ENQUIRIES TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              {(['All', ...ENQUIRY_STATUSES] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                    statusFilter === st
                      ? 'bg-[#1F1A17] text-white border-[#1F1A17]'
                      : 'bg-white text-[#5C534D] border-[#E5DDD4]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E5DDD4] p-10 text-center text-sm text-[#5C534D]">
                No enquiries match the selected status.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEnquiries.map((enq) => {
                  const replyUrl = buildWhatsAppUrl(
                    enq.phone,
                    `Hi ${enq.customerName}, thank you for contacting ${config.businessName} regarding your ${enq.productName} for ${enq.requiredDate}.`
                  );

                  return (
                    <article
                      key={enq.id}
                      className="bg-white rounded-2xl border border-[#E5DDD4] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C534D]">
                          <span className="uppercase font-semibold text-[#6B2D2B]">{enq.type}</span>
                          <span aria-hidden="true">·</span>
                          <span>{new Date(enq.timestamp).toLocaleString()}</span>
                          <span aria-hidden="true">·</span>
                          <span>Required: {enq.requiredDate}</span>
                        </div>
                        <h3 className="font-display text-lg font-semibold text-[#1F1A17]">
                          {enq.customerName} ({enq.phone})
                        </h3>
                        <p className="text-sm text-[#1F1A17]">
                          {enq.productName} — Qty {enq.quantity} · {enq.size} · {enq.flavour}
                          {enq.estimatedTotal
                            ? ` · Est. ${config.currency}${enq.estimatedTotal.toLocaleString('en-IN')}`
                            : ''}
                        </p>
                        {enq.cakeMessage && (
                          <p className="text-xs text-[#5C534D]">Cake message: &ldquo;{enq.cakeMessage}&rdquo;</p>
                        )}
                        {enq.specialInstructions && (
                          <p className="text-xs text-[#5C534D]">Notes: {enq.specialInstructions}</p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <div>
                          <label htmlFor={`status-${enq.id}`} className="sr-only">
                            Status for {enq.customerName}
                          </label>
                          <select
                            id={`status-${enq.id}`}
                            value={enq.status}
                            onChange={(e) =>
                              onUpdateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)
                            }
                            className="px-3 py-2 text-xs font-semibold bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl cursor-pointer"
                          >
                            {ENQUIRY_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>

                        <a
                          href={replyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#6B2D2B] rounded-xl"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Reply</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* OFFERS TAB */}
        {activeTab === 'offers' && (
          <div className="space-y-6">
            <form
              onSubmit={handleCreateOffer}
              className="bg-white rounded-2xl border border-[#E5DDD4] p-6 space-y-4"
            >
              <h2 className="font-display text-xl font-semibold text-[#1F1A17]">
                Create Promotional Offer
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  value={newOfferTitle}
                  onChange={(e) => setNewOfferTitle(e.target.value)}
                  placeholder="Offer title (e.g. Festive 15% Off)"
                  className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
                <input
                  type="text"
                  value={newOfferValidity}
                  onChange={(e) => setNewOfferValidity(e.target.value)}
                  placeholder="Validity (e.g. Valid till Sunday)"
                  className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
                <input
                  type="text"
                  value={newOfferDesc}
                  onChange={(e) => setNewOfferDesc(e.target.value)}
                  placeholder="Short description"
                  className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#6B2D2B] rounded-xl cursor-pointer"
              >
                Add Offer
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {offers.map((offer) => (
                <div
                  key={offer.id}
                  className="bg-white rounded-2xl border border-[#E5DDD4] p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-medium text-[#6B2D2B]">{offer.validity}</p>
                    <h3 className="font-display text-lg font-semibold text-[#1F1A17] mt-1">
                      {offer.title}
                    </h3>
                    <p className="text-xs text-[#5C534D] mt-1">{offer.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleOffer(offer.id)}
                      className={`px-3 py-1 text-xs font-semibold rounded-lg border cursor-pointer ${
                        offer.active
                          ? 'bg-[#6B2D2B] text-white border-[#6B2D2B]'
                          : 'bg-[#FAF8F5] text-[#5C534D] border-[#D7CCC0]'
                      }`}
                    >
                      {offer.active ? 'Active' : 'Paused'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteOffer(offer.id)}
                      className="text-xs text-red-700 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CUSTOMERS TAB */}
        {activeTab === 'customers' && (
          <div className="bg-white rounded-2xl border border-[#E5DDD4] overflow-hidden">
            <div className="p-5 border-b border-[#E5DDD4]">
              <h2 className="font-display text-xl font-semibold text-[#1F1A17]">
                Customer Directory ({uniqueCustomers.length})
              </h2>
            </div>
            <div className="divide-y divide-[#F2EDE7]">
              {uniqueCustomers.map((c) => (
                <div key={`${c.name}-${c.phone}`} className="px-5 py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#1F1A17]">{c.name}</p>
                    <p className="text-xs text-[#5C534D]">
                      {c.phone} {c.email ? `· ${c.email}` : ''} · Last occasion: {c.lastOccasion}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#6B2D2B] tabular-nums">
                    {c.count} {c.count === 1 ? 'enquiry' : 'enquiries'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REVIEWS TAB */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <form
              onSubmit={handleCreateReview}
              className="bg-white rounded-2xl border border-[#E5DDD4] p-6 space-y-4"
            >
              <h2 className="font-display text-xl font-semibold text-[#1F1A17]">
                Add Verified Customer Review
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={newRevName}
                  onChange={(e) => setNewRevName(e.target.value)}
                  placeholder="Customer name"
                  className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
                <input
                  type="text"
                  value={newRevOccasion}
                  onChange={(e) => setNewRevOccasion(e.target.value)}
                  placeholder="Occasion (e.g. Wedding)"
                  className="px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
              </div>
              <textarea
                rows={2}
                required
                value={newRevComment}
                onChange={(e) => setNewRevComment(e.target.value)}
                placeholder="Verified review quote..."
                className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
              />
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#6B2D2B] rounded-xl cursor-pointer"
              >
                Publish Verified Review
              </button>
            </form>

            <div className="space-y-3">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white rounded-2xl border border-[#E5DDD4] p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-medium text-[#5C534D]">
                      {rev.isSampleDemo ? 'Sample Showcase' : 'Verified Review'} · {rev.occasion}
                    </p>
                    <p className="text-sm font-semibold text-[#1F1A17] mt-1">{rev.customerName}</p>
                    <p className="text-xs text-[#5C534D] mt-1">{rev.comment}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteReview(rev.id)}
                    className="text-xs font-semibold text-red-700 hover:underline cursor-pointer shrink-0"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white rounded-2xl border border-[#E5DDD4] p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-display text-xl font-semibold text-[#1F1A17]">
              Central Bakery Configuration
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cfg-name" className="block text-xs font-semibold text-[#5C534D] mb-1">
                  Bakery Name
                </label>
                <input
                  id="cfg-name"
                  type="text"
                  value={draftConfig.businessName}
                  onChange={(e) =>
                    setDraftConfig({ ...draftConfig, businessName: e.target.value, logo: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
              </div>

              <div>
                <label htmlFor="cfg-tagline" className="block text-xs font-semibold text-[#5C534D] mb-1">
                  Tagline
                </label>
                <input
                  id="cfg-tagline"
                  type="text"
                  value={draftConfig.tagline}
                  onChange={(e) => setDraftConfig({ ...draftConfig, tagline: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
              </div>

              <div>
                <label htmlFor="cfg-whatsapp" className="block text-xs font-semibold text-[#5C534D] mb-1">
                  WhatsApp Number (digits with country code)
                </label>
                <input
                  id="cfg-whatsapp"
                  type="text"
                  value={draftConfig.whatsapp}
                  onChange={(e) => setDraftConfig({ ...draftConfig, whatsapp: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
              </div>

              <div>
                <label htmlFor="cfg-phone" className="block text-xs font-semibold text-[#5C534D] mb-1">
                  Display Phone
                </label>
                <input
                  id="cfg-phone"
                  type="text"
                  value={draftConfig.phone}
                  onChange={(e) => setDraftConfig({ ...draftConfig, phone: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
              </div>

              <div>
                <label htmlFor="cfg-ig-user" className="block text-xs font-semibold text-[#5C534D] mb-1">
                  Instagram Username (without @)
                </label>
                <input
                  id="cfg-ig-user"
                  type="text"
                  value={draftConfig.instagramUsername}
                  onChange={(e) =>
                    setDraftConfig({ ...draftConfig, instagramUsername: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
              </div>

              <div>
                <label htmlFor="cfg-ig-url" className="block text-xs font-semibold text-[#5C534D] mb-1">
                  Instagram Profile URL
                </label>
                <input
                  id="cfg-ig-url"
                  type="url"
                  value={draftConfig.instagramUrl}
                  onChange={(e) => setDraftConfig({ ...draftConfig, instagramUrl: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
              </div>

              <div>
                <label htmlFor="cfg-ig-embed" className="block text-xs font-semibold text-[#5C534D] mb-1">
                  Official Instagram Post Embed Permalink (Optional)
                </label>
                <input
                  id="cfg-ig-embed"
                  type="url"
                  value={draftConfig.instagramEmbedPermalink}
                  onChange={(e) =>
                    setDraftConfig({ ...draftConfig, instagramEmbedPermalink: e.target.value })
                  }
                  placeholder="https://www.instagram.com/p/..."
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
              </div>

              <div>
                <label htmlFor="cfg-google-review" className="block text-xs font-semibold text-[#5C534D] mb-1">
                  Google Review URL
                </label>
                <input
                  id="cfg-google-review"
                  type="url"
                  value={draftConfig.googleReviewUrl}
                  onChange={(e) =>
                    setDraftConfig({ ...draftConfig, googleReviewUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
              </div>

              <div>
                <label htmlFor="cfg-google-maps" className="block text-xs font-semibold text-[#5C534D] mb-1">
                  Google Maps URL
                </label>
                <input
                  id="cfg-google-maps"
                  type="url"
                  value={draftConfig.googleMapsUrl}
                  onChange={(e) =>
                    setDraftConfig({ ...draftConfig, googleMapsUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
              </div>

              <div>
                <label htmlFor="cfg-hours" className="block text-xs font-semibold text-[#5C534D] mb-1">
                  Opening Hours
                </label>
                <input
                  id="cfg-hours"
                  type="text"
                  value={draftConfig.openingHours}
                  onChange={(e) => setDraftConfig({ ...draftConfig, openingHours: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
                />
              </div>
            </div>

            <div>
              <label htmlFor="cfg-address" className="block text-xs font-semibold text-[#5C534D] mb-1">
                Bakery Address
              </label>
              <input
                id="cfg-address"
                type="text"
                value={draftConfig.address}
                onChange={(e) => setDraftConfig({ ...draftConfig, address: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#D7CCC0] rounded-xl"
              />
            </div>

            <div className="flex items-center gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold text-white bg-[#6B2D2B] hover:bg-[#54211F] rounded-xl cursor-pointer"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Save Bakery Settings</span>
              </button>
              {settingsSaved && (
                <span role="status" className="text-xs font-semibold text-[#1E6B47]">
                  Settings saved and applied across storefront.
                </span>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
