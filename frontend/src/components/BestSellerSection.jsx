import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star, ShoppingCart, Heart, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import SectionOutlines from './SectionOutlines';

export default function BestSellerSection({
  products,
  wishlistIds,
  cartItems,
  onToggleWishlist,
  onAddToCart,
  onUpdateCartQuantity,
}) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const bestsellers = products.filter((p) => p.isBestseller);

  const getQuantity = (id) => {
    const found = cartItems.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  const scrollByCard = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? el.firstElementChild.getBoundingClientRect().width + 20
      : 320;
    el.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || !el.firstElementChild) return;
    const cardWidth = el.firstElementChild.getBoundingClientRect().width + 20;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.max(0, Math.min(idx, bestsellers.length - 1)));
  };

  return (
    <section id="bestsellers" className="relative overflow-hidden py-16 sm:py-20 bg-white">
      <SectionOutlines variant="dock" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-aqua mb-2">
                Most Ordered Picks
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-deep-ocean tracking-tight">
                Customer Favourites
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Popular coastal classics loved by seafood kitchens across India (sample ratings).
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Previous customer favourites"
                className="w-10 h-10 rounded-full bg-light-bg border border-slate-200 text-deep-ocean hover:bg-deep-ocean hover:text-white hover:border-deep-ocean flex items-center justify-center shadow-sm transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Next customer favourites"
                className="w-10 h-10 rounded-full bg-light-bg border border-slate-200 text-deep-ocean hover:bg-deep-ocean hover:text-white hover:border-deep-ocean flex items-center justify-center shadow-sm transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
        >
          {bestsellers.map((item) => {
            const qty = getQuantity(item.id);
            const wishlisted = wishlistIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="snap-start shrink-0 w-[82%] sm:w-[47%] lg:w-[calc(25%-15px)] p-[1px] rounded-2xl bg-gradient-to-br from-aqua/45 via-ocean/20 to-fresh-green/45 hover:from-aqua/85 hover:via-ocean/50 hover:to-fresh-green/85 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                <article className="bg-white rounded-[15px] overflow-hidden flex flex-col h-full">
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <Link to={`/product/${item.id}`} className="block w-full h-full">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-aqua text-white text-[11px] font-semibold shadow-sm pointer-events-none">
                    Bestseller
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(item.id)}
                    aria-label={
                      wishlisted
                        ? `Remove ${item.name} from wishlist`
                        : `Add ${item.name} to wishlist`
                    }
                    className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-colors ${
                      wishlisted
                        ? 'bg-rose-500 text-white'
                        : 'bg-white/90 text-slate-600 hover:text-rose-500'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link to={`/product/${item.id}`}>
                        <h3 className="font-heading text-base font-semibold text-deep-ocean hover:text-ocean transition-colors">
                          {item.name}
                        </h3>
                      </Link>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md shrink-0">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {item.rating}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{item.cutStyle}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div>
                      <span className="font-heading text-lg font-bold text-deep-ocean">
                        ₹{item.pricePerKg}
                      </span>
                      <span className="text-xs text-slate-500">/kg</span>
                    </div>

                    {qty > 0 ? (
                      <div className="inline-flex items-center gap-1.5 bg-aqua/10 rounded-xl px-1.5 py-1">
                        <button
                          type="button"
                          onClick={() => onUpdateCartQuantity(item.id, qty - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 rounded-lg bg-white text-deep-ocean flex items-center justify-center shadow-sm hover:bg-deep-ocean hover:text-white transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold text-deep-ocean px-1">{qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateCartQuantity(item.id, qty + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 rounded-lg bg-white text-deep-ocean flex items-center justify-center shadow-sm hover:bg-deep-ocean hover:text-white transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-deep-ocean hover:bg-ocean text-white text-xs font-semibold transition-colors"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
                </article>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-center gap-1.5" aria-hidden="true">
          {bestsellers.map((item, idx) => (
            <span
              key={item.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex ? 'w-6 bg-aqua' : 'w-1.5 bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
