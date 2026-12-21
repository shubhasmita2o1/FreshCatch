import { Heart, ShoppingCart, User, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnnouncementBar from './AnnouncementBar';
import Logo from './Logo';
import SearchBar from './SearchBar';
import LocationSelector from './LocationSelector';
import NavigationMenu from './NavigationMenu';

export default function Header({
  searchQuery,
  onSearchChange,
  onSubmitSearch,
  products,
  onSelectSuggestion,
  location,
  onLocationChange,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onOpenMobileMenu,
}) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-header border-b border-slate-100">
      <AnnouncementBar />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-2 sm:gap-5">
          {/* Left: Mobile hamburger + Brand Logo */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink-0">
            <button
              type="button"
              onClick={onOpenMobileMenu}
              aria-label="Open navigation menu"
              className="lg:hidden p-1.5 sm:p-2 -ml-1 rounded-xl text-deep-ocean hover:bg-light-bg transition-colors"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <Link to="/" aria-label="MAHAFreshCatch Home">
              <Logo />
            </Link>
          </div>

          {/* Center: Search Bar (desktop & tablet) */}
          <div className="hidden md:block flex-1 max-w-md xl:max-w-xl">
            <SearchBar
              value={searchQuery}
              onChange={onSearchChange}
              onSubmitSearch={onSubmitSearch}
              products={products}
              onSelectSuggestion={onSelectSuggestion}
            />
          </div>

          {/* Right: Location + Utility Icons */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <div className="hidden lg:block">
              <LocationSelector location={location} onLocationChange={onLocationChange} />
            </div>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account preview"
              title="Account (Frontend Preview)"
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200/80 text-deep-ocean hover:bg-light-bg hover:border-ocean/40 transition-colors"
            >
              <User className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Wishlist (${wishlistCount} items)`}
              className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-slate-200/80 text-deep-ocean hover:bg-light-bg hover:border-ocean/40 transition-colors"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] sm:min-w-[20px] h-[18px] sm:h-5 px-1 rounded-full bg-aqua text-white text-[10px] sm:text-[11px] font-bold flex items-center justify-center shadow-sm">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping cart (${cartCount} items)`}
              className="relative inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 h-9 sm:h-10 rounded-xl bg-deep-ocean hover:bg-ocean text-white font-semibold text-sm transition-colors shadow-sm"
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex items-center justify-center min-w-[18px] sm:min-w-[20px] h-[18px] sm:h-5 px-1 sm:px-1.5 rounded-full bg-aqua text-white text-[11px] sm:text-xs font-bold">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile compact search */}
        <div className="mt-2.5 flex md:hidden items-center gap-2">
          <div className="flex-1">
            <SearchBar
              value={searchQuery}
              onChange={onSearchChange}
              onSubmitSearch={onSubmitSearch}
              products={products}
              onSelectSuggestion={onSelectSuggestion}
              compact
            />
          </div>
        </div>
      </div>

      <NavigationMenu />
    </header>
  );
}
