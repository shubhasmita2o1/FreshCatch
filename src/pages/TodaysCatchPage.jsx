import { useState, useMemo } from 'react';
import { Anchor, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

export default function TodaysCatchPage({
  allProducts,
  wishlistIds,
  cartItems,
  onToggleWishlist,
  onAddToCart,
  onUpdateCartQuantity,
  onQuickView,
}) {
  const [selectedDock, setSelectedDock] = useState('all');

  const getQuantity = (id) => {
    const found = cartItems.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  const catchProducts = useMemo(() => {
    const base = allProducts.filter((p) => p.isTodaysCatch);
    if (selectedDock === 'all') return base;
    return base.filter((p) => p.docks?.includes(selectedDock));
  }, [allProducts, selectedDock]);

  const dockLabel =
    selectedDock === 'sassoon-dock'
      ? 'Sassoon Dock'
      : selectedDock === 'mallet-bunder'
        ? 'Mallet Bunder'
        : null;

  return (
    <div className="bg-light-bg min-h-[70vh]">
      <section className="bg-gradient-to-r from-deep-ocean via-[#0D4E73] to-ocean text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-aqua mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Morning Harbour Dispatch
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Today&apos;s Fresh Catch
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl">
            Handpicked coastal and freshwater selections landed at Sassoon Dock and Mallet Bunder.
            Sample demonstration pricing and ratings are shown for preview.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {[
              { id: 'all', label: 'All Harbours' },
              { id: 'sassoon-dock', label: 'Sassoon Dock' },
              { id: 'mallet-bunder', label: 'Mallet Bunder' },
            ].map((dock) => (
              <button
                key={dock.id}
                type="button"
                onClick={() => setSelectedDock(dock.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  selectedDock === dock.id
                    ? 'bg-aqua text-white shadow-md'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                }`}
              >
                <Anchor className="w-3.5 h-3.5" />
                {dock.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 sm:pt-12 sm:pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {catchProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              dockLabel={dockLabel}
              isWishlisted={wishlistIds.includes(product.id)}
              cartQuantity={getQuantity(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onUpdateCartQuantity={onUpdateCartQuantity}
              onQuickView={onQuickView}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/seafood"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-deep-ocean hover:bg-ocean text-white text-sm font-semibold transition-colors"
          >
            Explore All {allProducts.length} Seafood Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
