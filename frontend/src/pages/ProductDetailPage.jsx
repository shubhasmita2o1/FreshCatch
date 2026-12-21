import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Anchor,
  Star,
  Heart,
  ShoppingCart,
  ThermometerSnowflake,
  ShieldCheck,
  Plus,
  Minus,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage({
  allProducts,
  wishlistIds,
  cartItems,
  onToggleWishlist,
  onAddToCart,
  onUpdateCartQuantity,
  onQuickView,
}) {
  const { productId } = useParams();
  const product = allProducts.find((p) => p.id === productId) || allProducts[0];

  const [selectedDock, setSelectedDock] = useState(product.primaryDock || 'Sassoon Dock');
  const [selectedCut, setSelectedCut] = useState(product.cutOptions?.[0] || product.cutStyle);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedDock(product.primaryDock || 'Sassoon Dock');
    setSelectedCut(product.cutOptions?.[0] || product.cutStyle);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const isWishlisted = wishlistIds.includes(product.id);
  const related = allProducts
    .filter((p) => p.id !== product.id && (p.categorySlug === product.categorySlug || p.isTodaysCatch))
    .slice(0, 4);

  const getQuantity = (id) => {
    const found = cartItems.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  return (
    <div className="bg-light-bg min-h-[75vh] pt-8 pb-20 sm:pt-12 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6">
          <Link to="/" className="hover:text-deep-ocean font-medium inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            Home
          </Link>
          <span>/</span>
          <Link to="/seafood" className="hover:text-deep-ocean font-medium">
            Seafood Catalog
          </Link>
          <span>/</span>
          <span className="text-deep-ocean font-semibold">{product.name}</span>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative bg-slate-100 min-h-[300px] sm:min-h-[420px]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <span className="px-3 py-1 rounded-full bg-deep-ocean text-white text-xs font-bold">
                {product.discountPercent}% OFF
              </span>
              <span className="px-3 py-1 rounded-full bg-white/95 text-fresh-green text-xs font-semibold">
                {product.freshnessLabel}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-aqua">
                  {product.category}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {product.rating} ({product.reviewCount} sample reviews)
                </span>
              </div>

              <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-deep-ocean mt-2">
                {product.name}
              </h1>
              <p className="text-sm font-medium text-ocean mt-1">{product.regionalName}</p>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-heading text-3xl font-bold text-deep-ocean">
                  ₹{product.pricePerKg}
                </span>
                <span className="text-sm text-slate-500">/ kg</span>
                <span className="text-base text-slate-400 line-through">
                  ₹{product.originalPricePerKg}
                </span>
                <span className="text-xs text-slate-400">(Sample demonstration price)</span>
              </div>

              <p className="mt-4 text-sm text-slate-600 leading-relaxed">{product.description}</p>

              {/* Harbour Origin Category Choice */}
              <div className="mt-6">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Select Harbour Source
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['Sassoon Dock', 'Mallet Bunder'].map((dock) => (
                    <button
                      key={dock}
                      type="button"
                      onClick={() => setSelectedDock(dock)}
                      className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                        selectedDock === dock
                          ? 'bg-deep-ocean text-white border-deep-ocean shadow-sm'
                          : 'bg-light-bg text-ink border-slate-200 hover:border-ocean/40'
                      }`}
                    >
                      <Anchor className="w-4 h-4 text-aqua" />
                      {dock}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cut Preference */}
              {product.cutOptions && (
                <div className="mt-5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Select Cut Style
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.cutOptions.map((cut) => (
                      <button
                        key={cut}
                        type="button"
                        onClick={() => setSelectedCut(cut)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                          selectedCut === cut
                            ? 'bg-aqua/15 border-aqua text-deep-ocean'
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

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center border border-slate-200 rounded-xl bg-light-bg">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-3 text-deep-ocean hover:bg-white rounded-l-xl"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-deep-ocean">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-3 text-deep-ocean hover:bg-white rounded-r-xl"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onAddToCart({ ...product, selectedDock, selectedCut }, quantity)
                  }
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-deep-ocean hover:bg-ocean text-white text-sm font-semibold transition-colors shadow-sm"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart • ₹{product.pricePerKg * quantity}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className={`p-3.5 rounded-xl border transition-colors ${
                    isWishlisted
                      ? 'bg-rose-500 border-rose-500 text-white'
                      : 'border-slate-200 text-slate-600 hover:text-rose-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs text-slate-600 pt-2">
                <div className="flex items-center gap-2">
                  <ThermometerSnowflake className="w-4 h-4 text-aqua shrink-0" />
                  <span>Chilled 0–4°C gel-packed transit</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-fresh-green shrink-0" />
                  <span>Cleaned with potable water</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Seafood */}
        <section className="mt-14">
          <h2 className="font-heading text-2xl font-bold text-deep-ocean mb-6">
            More From Sassoon Dock &amp; Mallet Bunder
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isWishlisted={wishlistIds.includes(item.id)}
                cartQuantity={getQuantity(item.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onUpdateCartQuantity={onUpdateCartQuantity}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
