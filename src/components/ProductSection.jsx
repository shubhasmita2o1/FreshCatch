import { useState, useMemo } from 'react';
import { RotateCcw, Info, ArrowRight, Anchor } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import Reveal from './Reveal';
import SectionOutlines from './SectionOutlines';

export default function ProductSection({
  allProducts,
  wishlistIds,
  cartItems,
  onToggleWishlist,
  onAddToCart,
  onUpdateCartQuantity,
  onQuickView,
}) {
  const [selectedTab, setSelectedTab] = useState('todays-catch');
  const [selectedDock, setSelectedDock] = useState('all');

  const getQuantity = (id) => {
    const found = cartItems.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  const quickTabs = [
    { id: 'todays-catch', label: "Today's Catch" },
    { id: 'all', label: 'All Seafood' },
    { id: 'premium-fish', label: 'Premium Fish' },
    { id: 'sea-fish', label: 'Sea Fish' },
    { id: 'prawns-shrimps', label: 'Prawns' },
    { id: 'crabs', label: 'Crabs' },
    { id: 'freshwater-fish', label: 'Freshwater' },
  ];

  const dockTabs = [
    { id: 'all', label: 'All Harbours' },
    { id: 'sassoon-dock', label: 'Sassoon Dock' },
    { id: 'mallet-bunder', label: 'Mallet Bunder' },
  ];

  const filteredProducts = useMemo(() => {
    let list =
      selectedTab === 'todays-catch'
        ? allProducts.filter((p) => p.isTodaysCatch)
        : selectedTab === 'all'
          ? allProducts
          : allProducts.filter(
              (p) =>
                p.categorySlug === selectedTab ||
                (p.secondaryCategories && p.secondaryCategories.includes(selectedTab))
            );

    if (selectedDock !== 'all') {
      list = list.filter((p) => p.docks?.includes(selectedDock));
    }

    return list;
  }, [allProducts, selectedTab, selectedDock]);

  const dockLabel =
    selectedDock === 'sassoon-dock'
      ? 'Sassoon Dock'
      : selectedDock === 'mallet-bunder'
        ? 'Mallet Bunder'
        : null;

  return (
    <section id="todays-catch" className="relative overflow-hidden py-16 sm:py-20 bg-white">
      <SectionOutlines variant="catch" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-aqua mb-2">
                Morning Dock Selection
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-deep-ocean tracking-tight">
                Today&apos;s Fresh Catch
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Handpicked seafood selections from Sassoon Dock &amp; Mallet Bunder.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {quickTabs.map((tab) => {
                const active = selectedTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedTab(tab.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? 'bg-deep-ocean text-white shadow-sm'
                        : 'bg-light-bg text-ink/80 hover:bg-aqua/15 hover:text-deep-ocean'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Harbour category bar + Sample notice */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7 px-4 py-3 rounded-2xl bg-light-bg border border-slate-200/70">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-deep-ocean mr-1">
                <Anchor className="w-3.5 h-3.5 text-aqua" />
                Harbour:
              </span>
              {dockTabs.map((dock) => (
                <button
                  key={dock.id}
                  type="button"
                  onClick={() => setSelectedDock(dock.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                    selectedDock === dock.id
                      ? 'bg-aqua text-white shadow-sm'
                      : 'bg-white text-ink/80 border border-slate-200 hover:border-aqua/50'
                  }`}
                >
                  {dock.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-ocean shrink-0" />
                Sample demonstration pricing &amp; ratings
              </span>
              {(selectedTab !== 'todays-catch' || selectedDock !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTab('todays-catch');
                    setSelectedDock('all');
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-ocean hover:text-deep-ocean"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {filteredProducts.map((product, idx) => (
            <Reveal key={product.id} delay={(idx % 4) * 65}>
              <ProductCard
                product={product}
                dockLabel={dockLabel}
                isWishlisted={wishlistIds.includes(product.id)}
                cartQuantity={getQuantity(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onUpdateCartQuantity={onUpdateCartQuantity}
                onQuickView={onQuickView}
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to={selectedDock !== 'all' ? `/dock/${selectedDock}` : '/seafood'}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-light-bg hover:bg-deep-ocean text-deep-ocean hover:text-white border border-slate-200 hover:border-deep-ocean font-semibold text-sm transition-all shadow-sm"
          >
            {selectedDock !== 'all'
              ? `Open ${dockLabel} Full Catalog`
              : 'Browse Complete Seafood Catalog'}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
