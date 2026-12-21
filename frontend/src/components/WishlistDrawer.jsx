import { X, Heart, ShoppingCart } from 'lucide-react';

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistProducts,
  onToggleWishlist,
  onAddToCart,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist drawer"
    >
      <div
        className="fixed inset-0 bg-deep-ocean/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <h2 className="font-heading text-lg font-semibold text-deep-ocean">Saved Seafood</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="p-2 rounded-xl text-slate-500 hover:text-deep-ocean hover:bg-light-bg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {wishlistProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-14 h-14 rounded-2xl bg-light-bg text-rose-500 flex items-center justify-center mx-auto mb-4">
                <Heart className="w-7 h-7" />
              </div>
              <p className="font-heading text-base font-semibold text-deep-ocean">
                No saved seafood yet
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Tap the heart icon on any product card to save your favourite catch here.
              </p>
            </div>
          ) : (
            wishlistProducts.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 p-3 rounded-2xl border border-slate-100 bg-light-bg/50"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 bg-slate-100"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-heading text-sm font-semibold text-deep-ocean truncate">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(item.id)}
                        aria-label={`Remove ${item.name} from wishlist`}
                        className="text-rose-500 hover:text-rose-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500">{item.regionalName}</p>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="font-heading text-sm font-bold text-deep-ocean">
                      ₹{item.pricePerKg}/kg
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-deep-ocean hover:bg-ocean text-white text-xs font-semibold transition-colors"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
