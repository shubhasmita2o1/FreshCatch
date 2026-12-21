import { Heart, ShoppingCart, Star, Plus, Minus, Check, Eye, Anchor } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductCard({
  product,
  isWishlisted,
  cartQuantity,
  onToggleWishlist,
  onAddToCart,
  onUpdateCartQuantity,
  onQuickView,
  dockLabel,
}) {
  const displayDock = dockLabel || product.primaryDock || 'Sassoon Dock';

  return (
    <div className="p-[1px] rounded-2xl bg-gradient-to-br from-aqua/45 via-ocean/20 to-fresh-green/45 hover:from-aqua/85 hover:via-ocean/50 hover:to-fresh-green/85 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 h-full">
      <article className="group bg-white rounded-[15px] flex flex-col overflow-hidden h-full">
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Top-left badges */}
        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5 pointer-events-none">
          <span className="px-2.5 py-1 rounded-full bg-deep-ocean text-white text-[11px] font-bold tracking-wide shadow-sm">
            {product.discountPercent}% OFF
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-fresh-green text-[11px] font-semibold border border-fresh-green/20 shadow-sm">
            {product.freshnessLabel}
          </span>
        </div>

        {/* Top-right Wishlist Heart */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all shadow-sm ${
            isWishlisted
              ? 'bg-rose-500 text-white scale-105'
              : 'bg-white/90 text-slate-600 hover:text-rose-500 hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Bottom-right Quick View button */}
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-deep-ocean/85 hover:bg-aqua text-white text-[11px] font-semibold backdrop-blur-md opacity-95 sm:opacity-0 sm:group-hover:opacity-100 translate-y-0 sm:translate-y-1 sm:group-hover:translate-y-0 transition-all duration-300 shadow-md"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
        )}

        {/* Bottom-left Dock tag */}
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-deep-ocean/75 backdrop-blur-sm text-[10px] font-medium text-white pointer-events-none">
          <Anchor className="w-2.5 h-2.5 text-aqua" />
          {displayDock}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link to={`/product/${product.id}`}>
                <h3 className="font-heading text-base sm:text-lg font-semibold text-deep-ocean hover:text-ocean transition-colors leading-snug">
                  {product.name}
                </h3>
              </Link>
              <p className="text-xs font-medium text-ocean/85 mt-0.5">{product.regionalName}</p>
            </div>
            <div
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-50 border border-amber-200/70 text-amber-700 text-xs font-semibold shrink-0"
              title="Sample demonstration rating"
            >
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>{product.rating}</span>
            </div>
          </div>

          <p className="mt-2 text-xs text-slate-500">{product.cutStyle}</p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-slate-100">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-lg sm:text-xl font-bold text-deep-ocean">
                ₹{product.pricePerKg}
              </span>
              <span className="text-xs font-medium text-slate-500">/ kg</span>
              <span className="text-xs text-slate-400 line-through">
                ₹{product.originalPricePerKg}
              </span>
            </div>
            <span className="text-[11px] text-slate-400">Sample price</span>
          </div>

          {cartQuantity > 0 ? (
            <div className="flex items-center justify-between gap-2 bg-aqua/10 border border-aqua/30 rounded-xl px-2 py-1.5">
              <button
                type="button"
                onClick={() => onUpdateCartQuantity(product.id, cartQuantity - 1)}
                aria-label={`Decrease quantity of ${product.name}`}
                className="w-8 h-8 rounded-lg bg-white text-deep-ocean hover:bg-deep-ocean hover:text-white flex items-center justify-center shadow-sm transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-deep-ocean">
                <Check className="w-4 h-4 text-fresh-green" />
                {cartQuantity} in Cart
              </span>
              <button
                type="button"
                onClick={() => onUpdateCartQuantity(product.id, cartQuantity + 1)}
                aria-label={`Increase quantity of ${product.name}`}
                className="w-8 h-8 rounded-lg bg-white text-deep-ocean hover:bg-deep-ocean hover:text-white flex items-center justify-center shadow-sm transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-deep-ocean hover:bg-ocean text-white text-sm font-semibold transition-all active:scale-[0.98] shadow-sm"
            >
              <ShoppingCart className="w-4 h-4" aria-hidden="true" />
              Add to Cart
            </button>
          )}
        </div>
      </div>
      </article>
    </div>
  );
}
