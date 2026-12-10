import { X, Trash2, Plus, Minus, ShoppingBag, Info } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.pricePerKg * item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart preview"
    >
      <div
        className="fixed inset-0 bg-deep-ocean/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-ocean" />
            <h2 className="font-heading text-lg font-semibold text-deep-ocean">
              Your Catch Cart
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="p-2 rounded-xl text-slate-500 hover:text-deep-ocean hover:bg-light-bg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-2.5 bg-light-bg border-b border-slate-100 flex items-center gap-2 text-xs text-slate-600">
          <Info className="w-4 h-4 text-aqua shrink-0" />
          <span>Homepage interactive cart preview — no live checkout or payment is processed.</span>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-14 h-14 rounded-2xl bg-light-bg text-ocean flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <p className="font-heading text-base font-semibold text-deep-ocean">
                Your cart is empty
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Add fresh fish, prawns, or crabs from Today&apos;s Catch to preview your selection.
              </p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 p-3 rounded-2xl border border-slate-100 bg-light-bg/50"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 bg-slate-100"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-heading text-sm font-semibold text-deep-ocean truncate">
                      {item.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 truncate">
                    {item.regionalName}
                    {item.selectedDock ? ` • ${item.selectedDock}` : ''}
                    {item.selectedCut ? ` • ${item.selectedCut}` : ''}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="font-heading text-sm font-bold text-deep-ocean">
                      ₹{item.pricePerKg * item.quantity}
                    </span>
                    <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-1 py-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-6 h-6 flex items-center justify-center text-deep-ocean hover:bg-light-bg rounded"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold px-1.5">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-6 h-6 flex items-center justify-center text-deep-ocean hover:bg-light-bg rounded"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-5 border-t border-slate-100 bg-white space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Estimated Sample Subtotal</span>
              <span className="font-heading text-xl font-bold text-deep-ocean">₹{subtotal}</span>
            </div>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={onClearCart}
                className="px-4 py-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-light-bg transition-colors"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-4 rounded-xl bg-deep-ocean hover:bg-ocean text-white text-sm font-semibold transition-colors"
              >
                Continue Browsing Homepage
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
