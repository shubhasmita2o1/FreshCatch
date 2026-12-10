import { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom';
import { Anchor, Clock, MapPin, RotateCcw, Search, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import { DOCKS } from '../data/docks';
import ProductCard from '../components/ProductCard';

export default function CatalogPage({
  categories,
  allProducts,
  wishlistIds,
  cartItems,
  onToggleWishlist,
  onAddToCart,
  onUpdateCartQuantity,
  onQuickView,
}) {
  const { dockSlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [localSearch, setLocalSearch] = useState(initialQuery);
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
  }, [searchParams]);

  useEffect(() => {
    setLocalSearch(searchParams.get('search') || '');
  }, [searchParams]);

  const activeDock = dockSlug ? DOCKS.find((d) => d.id === dockSlug) : null;

  const getQuantity = (id) => {
    const found = cartItems.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    const nextParams = new URLSearchParams(searchParams);
    if (slug === 'all') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', slug);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    let list = [...allProducts];

    if (activeDock) {
      list = list.filter((p) => p.docks?.includes(activeDock.id));
    }

    if (selectedCategory !== 'all') {
      list = list.filter(
        (p) =>
          p.categorySlug === selectedCategory ||
          (p.secondaryCategories && p.secondaryCategories.includes(selectedCategory))
      );
    }

    const q = localSearch.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.regionalName.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.cutStyle.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.pricePerKg - b.pricePerKg);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.pricePerKg - a.pricePerKg);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [allProducts, activeDock, selectedCategory, localSearch, sortBy]);

  return (
    <div className="bg-light-bg min-h-[70vh]">
      {/* Top Banner: Dock Header or All Seafood Catalog Header */}
      {activeDock ? (
        <section className="relative bg-deep-ocean text-white overflow-hidden">
          <img
            src={activeDock.image}
            alt={activeDock.name}
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-deep-ocean/95 via-deep-ocean/85 to-ocean/60" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-aqua hover:text-white transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Homepage
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-aqua mb-3">
                  <Anchor className="w-3.5 h-3.5" />
                  <span>Harbour Category • {activeDock.shortTag}</span>
                </div>
                <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                  {activeDock.name} Seafood Catalog
                </h1>
                <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                  {activeDock.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-aqua">
                  <Clock className="w-4 h-4" />
                  <span>{activeDock.landingWindow}</span>
                  <span className="text-white/40">•</span>
                  <MapPin className="w-4 h-4" />
                  <span>{allProducts.length} Products Available</span>
                </div>
              </div>

              {/* Harbour Category Switcher */}
              <div className="flex flex-wrap gap-2 bg-white/10 backdrop-blur-md p-1.5 rounded-2xl border border-white/15 self-start lg:self-end">
                {DOCKS.map((dock) => (
                  <button
                    key={dock.id}
                    type="button"
                    onClick={() => navigate(dock.route)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                      dock.id === activeDock.id
                        ? 'bg-aqua text-white shadow-sm'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {dock.name}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => navigate('/seafood')}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-all"
                >
                  All Harbours
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-gradient-to-r from-deep-ocean to-ocean text-white py-12 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-aqua mb-2">
                  Complete Marketplace Catalog
                </span>
                <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">
                  All Fresh Seafood
                </h1>
                <p className="mt-2 text-sm sm:text-base text-slate-200 max-w-2xl">
                  Browse the complete MAHAFreshCatch catalog sourced daily from Sassoon Dock and
                  Mallet Bunder.
                </p>
              </div>

              {/* Quick Harbour Category Links */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-white/75 mr-1">
                  Browse by Harbour:
                </span>
                {DOCKS.map((dock) => (
                  <Link
                    key={dock.id}
                    to={dock.route}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-aqua border border-white/20 text-xs font-semibold text-white transition-colors"
                  >
                    <Anchor className="w-3.5 h-3.5 text-aqua group-hover:text-white" />
                    {dock.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filter & Catalog Controls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 sm:pt-10 sm:pb-24">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-card mb-8 space-y-4">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-deep-ocean text-white shadow-sm'
                  : 'bg-light-bg text-ink/80 hover:bg-aqua/15'
              }`}
            >
              All Seafood ({allProducts.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-deep-ocean text-white shadow-sm'
                    : 'bg-light-bg text-ink/80 hover:bg-aqua/15'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search + Sort Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Filter inside catalog (e.g. Pomfret, Surmai, Prawns)..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-light-bg border border-slate-200 focus:border-aqua focus:bg-white text-sm outline-none transition-colors"
                aria-label="Filter catalog products"
              />
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="text-xs text-slate-500">
                Showing <strong>{filteredProducts.length}</strong> items
              </span>

              <div className="inline-flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-ocean" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort seafood products"
                  className="bg-light-bg border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-deep-ocean outline-none focus:border-aqua"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                dockLabel={activeDock ? activeDock.name : null}
                isWishlisted={wishlistIds.includes(product.id)}
                cartQuantity={getQuantity(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={(p) =>
                  onAddToCart(
                    activeDock ? { ...p, selectedDock: activeDock.name } : p
                  )
                }
                onUpdateCartQuantity={onUpdateCartQuantity}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-4 bg-white rounded-3xl border border-dashed border-slate-300">
            <p className="font-heading text-lg font-semibold text-deep-ocean">
              No seafood items match your current filter
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Reset filters to view all items available at{' '}
              {activeDock ? activeDock.name : 'Sassoon Dock & Mallet Bunder'}.
            </p>
            <button
              type="button"
              onClick={() => {
                handleCategoryChange('all');
                setLocalSearch('');
                setSortBy('featured');
              }}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-deep-ocean text-white text-sm font-semibold hover:bg-ocean transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Catalog Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
