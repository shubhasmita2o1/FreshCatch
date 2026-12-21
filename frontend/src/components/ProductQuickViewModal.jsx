import { useState, useEffect } from 'react';
import { X, Star, Anchor, ShoppingCart, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductQuickViewModal({
  product,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
}) {
  const [selectedDock, setSelectedDock] = useState('Sassoon Dock');
  const [selectedCut, setSelectedCut] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedDock(product.primaryDock || 'Sassoon Dock');
      setSelectedCut(product.cutOptions?.[0] || product.cutStyle);
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart({
      ...product,
      selectedDock,
      selectedCut,
    }, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
    >
      <div
        className="fixed inset-0 bg-deep-ocean/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-100 z-10 grid grid-cols-1 md:grid-cols-12 animate-toast">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-deep-ocean flex items-center justify-center shadow-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="md:col-span-5 relative min-h-[220px] bg-slate-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-deep-ocean text-white text-xs font-bold">
            {product.discountPercent}% OFF
          </span>
        </div>

        <div className="md:col-span-7 p-6 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-aqua">
              <span>{product.category}</span>
              <span>•</span>
              <span className="text-fresh-green">{product.freshnessLabel}</span>
            </div>

            <h3 className="font-heading text-2xl font-bold text-deep-ocean mt-1">
              {product.name}
            </h3>
            <p className="text-xs font-medium text-ocean">{product.regionalName}</p>

            <div className="mt-2.5 flex items-center gap-3">
              <span className="font-heading text-2xl font-bold text-deep-ocean">
                ₹{product.pricePerKg}
                <span className="text-xs font-normal text-slate-500"> / kg</span>
              </span>
              <span className="text-sm text-slate-400 line-through">
                ₹{product.originalPricePerKg}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 text-xs font-semibold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {product.rating}
              </span>
            </div>

            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {product.description}
            </p>

            {/* Dock Origin Selector */}
            <div className="mt-4">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Landing Harbour Category
              </span>
              <div className="grid grid-cols-2 gap-2">
                {['Sassoon Dock', 'Mallet Bunder'].map((dock) => (
                  <button
                    key={dock}
                    type="button"
                    onClick={() => setSelectedDock(dock)}
                    className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                      selectedDock === dock
                        ? 'bg-deep-ocean text-white border-deep-ocean shadow-sm'
                        : 'bg-light-bg text-ink border-slate-200 hover:border-ocean/40'
                    }`}
                  >
                    <Anchor className="w-3.5 h-3.5" />
                    {dock}
                  </button>
                ))}
              </div>
            </div>

            {/* Cut Style */}
            {product.cutOptions && (
              <div className="mt-3">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Cut Preference
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.cutOptions.map((cut) => (
                    <button
                      key={cut}
                      type="button"
                      onClick={() => setSelectedCut(cut)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                        selectedCut === cut
                          ? 'bg-aqua/15 border-aqua text-deep-ocean font-semibold'
                          : 'bg-light-bg border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {cut}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center border border-slate-200 rounded-xl bg-light-bg">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-2 text-sm font-bold text-deep-ocean hover:bg-white rounded-l-xl"
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span className="px-3 text-sm font-bold text-deep-ocean">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-2 text-sm font-bold text-deep-ocean hover:bg-white rounded-r-xl"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-deep-ocean hover:bg-ocean text-white text-sm font-semibold transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`p-2.5 rounded-xl border transition-colors ${
                isWishlisted
                  ? 'bg-rose-500 border-rose-500 text-white'
                  : 'border-slate-200 text-slate-600 hover:text-rose-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>

            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-ocean hover:text-deep-ocean pt-1"
            >
              View Full Product Details
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
