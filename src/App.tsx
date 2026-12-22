import { useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { BestSellersSection } from './components/BestSellersSection';
import { Contact } from './components/Contact';
import { CustomCakeForm } from './components/CustomCakeForm';
import { FinalWhatsAppCta } from './components/FinalWhatsAppCta';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InstagramGallery } from './components/InstagramGallery';
import { InstagramSection } from './components/InstagramSection';
import { Location } from './components/Location';
import { Navbar, type ActiveRoute } from './components/Navbar';
import { OccasionSelector } from './components/OccasionSelector';
import { Offers } from './components/Offers';
import { ProductDetail } from './components/ProductDetail';
import { ProductGrid } from './components/ProductGrid';
import { Testimonials } from './components/Testimonials';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WhyChooseUsAndAbout } from './components/WhyChooseUsAndAbout';
import { localBakeryRepository, type BakeryAppState } from './services/bakeryRepository';
import type {
  BakeryConfig,
  CakeCategory,
  CustomerReview,
  EnquiryStatus,
  OccasionOption,
  OrderEnquiry,
  Product,
  SortOption,
  SpecialOffer,
} from './types/bakery';

export default function App() {
  const [appState, setAppState] = useState<BakeryAppState>(() =>
    localBakeryRepository.loadState()
  );
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Catalogue filtering state
  const [selectedCategory, setSelectedCategory] = useState<CakeCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionOption | null>(null);

  // Persist changes automatically
  useEffect(() => {
    localBakeryRepository.saveState(appState);
  }, [appState]);

  // Sync page <title> dynamically for SEO & clean UX
  useEffect(() => {
    const brand = appState.config.businessName;
    if (activeRoute === 'catalogue') {
      document.title = `Cake Catalogue – ${brand}`;
    } else if (activeRoute === 'product' && selectedProductId) {
      const found = appState.products.find((p) => p.id === selectedProductId);
      document.title = found ? `${found.name} – ${brand}` : `${brand} – Product`;
    } else if (activeRoute === 'custom') {
      document.title = `Custom Cakes – ${brand}`;
    } else if (activeRoute === 'admin') {
      document.title = `Owner Dashboard – ${brand}`;
    } else {
      document.title = `${brand} – Handcrafted Celebration & Custom Cakes`;
    }
  }, [activeRoute, selectedProductId, appState.config.businessName, appState.products]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (route: ActiveRoute, sectionId?: string) => {
    setActiveRoute(route);
    if (route !== 'product') {
      setSelectedProductId(null);
    }
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      scrollToTop();
    }
  };

  const handleBrowseCategory = (category: CakeCategory | 'All') => {
    setSelectedCategory(category);
    setActiveRoute('catalogue');
    scrollToTop();
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setActiveRoute('product');
    scrollToTop();
  };

  const handleLogEnquiry = (
    payload: Omit<OrderEnquiry, 'id' | 'timestamp' | 'status'>
  ) => {
    const newEnquiry: OrderEnquiry = {
      ...payload,
      id: `enq-${Date.now()}`,
      timestamp: new Date().toISOString(),
      status: 'New',
    };
    setAppState((prev) => ({
      ...prev,
      enquiries: [newEnquiry, ...prev.enquiries],
    }));
  };

  const activeProduct =
    appState.products.find((p) => p.id === selectedProductId) ?? null;

  // Admin handlers
  const handleUpdateConfig = (next: BakeryConfig) => {
    setAppState((prev) => ({ ...prev, config: next }));
  };

  const handleAddProduct = (product: Product) => {
    setAppState((prev) => ({ ...prev, products: [product, ...prev.products] }));
  };

  const handleUpdateProduct = (updated: Product) => {
    setAppState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === updated.id ? updated : p)),
    }));
  };

  const handleDeleteProduct = (id: string) => {
    setAppState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
  };

  const handleUpdateEnquiryStatus = (id: string, status: EnquiryStatus) => {
    setAppState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
    }));
  };

  const handleAddOffer = (offer: SpecialOffer) => {
    setAppState((prev) => ({ ...prev, offers: [offer, ...prev.offers] }));
  };

  const handleToggleOffer = (id: string) => {
    setAppState((prev) => ({
      ...prev,
      offers: prev.offers.map((o) => (o.id === id ? { ...o, active: !o.active } : o)),
    }));
  };

  const handleDeleteOffer = (id: string) => {
    setAppState((prev) => ({
      ...prev,
      offers: prev.offers.filter((o) => o.id !== id),
    }));
  };

  const handleAddReview = (review: CustomerReview) => {
    setAppState((prev) => ({ ...prev, reviews: [review, ...prev.reviews] }));
  };

  const handleDeleteReview = (id: string) => {
    setAppState((prev) => ({
      ...prev,
      reviews: prev.reviews.filter((r) => r.id !== id),
    }));
  };

  const handleResetDemo = () => {
    const fresh = localBakeryRepository.resetDemoState();
    setAppState(fresh);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1F1A17]">
      <Navbar
        config={appState.config}
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <>
            <Hero
              config={appState.config}
              onExploreCakes={() => handleBrowseCategory('All')}
              onOpenCustomCake={() => handleNavigate('custom')}
            />
            <BestSellersSection
              products={appState.products}
              config={appState.config}
              onViewDetails={handleViewProduct}
              onBrowseCategory={handleBrowseCategory}
            />
            <OccasionSelector
              selectedOccasion={selectedOccasion}
              onSelectOccasion={setSelectedOccasion}
              onChooseCategory={(cat) => handleBrowseCategory(cat)}
            />
            <WhyChooseUsAndAbout config={appState.config} />
            <Offers
              offers={appState.offers}
              config={appState.config}
              onSelectOfferCategory={(cat) => handleBrowseCategory(cat)}
            />
            <InstagramSection config={appState.config} />
            <InstagramGallery config={appState.config} />
            <Testimonials reviews={appState.reviews} config={appState.config} />
            <Location config={appState.config} />
            <Contact config={appState.config} onSubmitEnquiry={handleLogEnquiry} />
            <FinalWhatsAppCta
              config={appState.config}
              onOpenCustomCake={() => handleNavigate('custom')}
            />
          </>
        )}

        {activeRoute === 'catalogue' && (
          <ProductGrid
            products={appState.products}
            config={appState.config}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onViewDetails={handleViewProduct}
            onOpenCustomCake={() => handleNavigate('custom')}
          />
        )}

        {activeRoute === 'product' && activeProduct && (
          <ProductDetail
            product={activeProduct}
            config={appState.config}
            onBack={() => handleNavigate('catalogue')}
            onLogEnquiry={handleLogEnquiry}
          />
        )}

        {activeRoute === 'custom' && (
          <CustomCakeForm
            config={appState.config}
            onSubmitCustomRequest={handleLogEnquiry}
          />
        )}

        {activeRoute === 'admin' && (
          <AdminDashboard
            config={appState.config}
            products={appState.products}
            enquiries={appState.enquiries}
            offers={appState.offers}
            reviews={appState.reviews}
            onUpdateConfig={handleUpdateConfig}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
            onUpdateEnquiryStatus={handleUpdateEnquiryStatus}
            onAddOffer={handleAddOffer}
            onToggleOffer={handleToggleOffer}
            onDeleteOffer={handleDeleteOffer}
            onAddReview={handleAddReview}
            onDeleteReview={handleDeleteReview}
            onResetDemo={handleResetDemo}
            onExitDashboard={() => handleNavigate('home')}
          />
        )}
      </main>

      <Footer config={appState.config} onNavigate={handleNavigate} />

      {activeRoute !== 'admin' && (
        <WhatsAppButton
          config={appState.config}
          contextSubject={activeProduct ? activeProduct.name : selectedOccasion ?? undefined}
        />
      )}
    </div>
  );
}
