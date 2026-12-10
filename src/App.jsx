import { useState, useMemo, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import FishPriceMarquee from './components/FishPriceMarquee';
import MobileNavigation from './components/MobileNavigation';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import InfoModal from './components/InfoModal';
import ProductQuickViewModal from './components/ProductQuickViewModal';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import TodaysCatchPage from './pages/TodaysCatchPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutQualityPage from './pages/AboutQualityPage';
import SupportPage from './pages/SupportPage';
import { CATEGORIES } from './data/categories';
import { ALL_PRODUCTS } from './data/products';

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState({ city: 'Mumbai', pin: '400001' });
  const [cartItems, setCartItems] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [infoModal, setInfoModal] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message) => {
    setToast({ id: Date.now(), message });
  };

  const handleSubmitSearch = (val) => {
    const q = val.trim();
    navigate(q ? `/seafood?search=${encodeURIComponent(q)}` : '/seafood');
  };

  const handleSelectSuggestion = (product) => {
    setSearchQuery('');
    navigate(`/product/${product.id}`);
  };

  const handleLocationChange = (nextLoc) => {
    setLocation(nextLoc);
    showToast(`Delivery PIN updated to ${nextLoc.city} (${nextLoc.pin})`);
  };

  const handleAddToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
    showToast(`Added ${product.name} to your cart`);
  };

  const handleUpdateCartQuantity = (productId, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.id !== productId));
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.id === productId ? { ...i, quantity: nextQty } : i))
    );
  };

  const handleRemoveCartItem = (productId) => {
    setCartItems((prev) => prev.filter((i) => i.id !== productId));
  };

  const handleToggleWishlist = (productId) => {
    const product = ALL_PRODUCTS.find((p) => p.id === productId);
    const exists = wishlistIds.includes(productId);
    setWishlistIds((prev) =>
      exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    if (product) {
      showToast(
        exists
          ? `Removed ${product.name} from wishlist`
          : `Saved ${product.name} to wishlist`
      );
    }
  };

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const wishlistProducts = useMemo(
    () => ALL_PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-bg text-ink">
      <ScrollToTopOnRoute />

      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSubmitSearch={handleSubmitSearch}
        products={ALL_PRODUCTS}
        onSelectSuggestion={handleSelectSuggestion}
        location={location}
        onLocationChange={handleLocationChange}
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() =>
          setInfoModal({
            title: 'Account Preview (Frontend Storefront)',
            body: 'This multi-page frontend storefront focuses on browsing Sassoon Dock, Mallet Bunder, and our seafood catalog. Customer sign-in and checkout are not active in this demo.',
          })
        }
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSubmitSearch={handleSubmitSearch}
        products={ALL_PRODUCTS}
        onSelectSuggestion={handleSelectSuggestion}
        location={location}
        onLocationChange={handleLocationChange}
      />

      <FishPriceMarquee products={ALL_PRODUCTS} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                categories={CATEGORIES}
                allProducts={ALL_PRODUCTS}
                wishlistIds={wishlistIds}
                cartItems={cartItems}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onUpdateCartQuantity={handleUpdateCartQuantity}
                onQuickView={setQuickViewProduct}
              />
            }
          />
          <Route
            path="/seafood"
            element={
              <CatalogPage
                categories={CATEGORIES}
                allProducts={ALL_PRODUCTS}
                wishlistIds={wishlistIds}
                cartItems={cartItems}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onUpdateCartQuantity={handleUpdateCartQuantity}
                onQuickView={setQuickViewProduct}
              />
            }
          />
          <Route
            path="/dock/:dockSlug"
            element={
              <CatalogPage
                categories={CATEGORIES}
                allProducts={ALL_PRODUCTS}
                wishlistIds={wishlistIds}
                cartItems={cartItems}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onUpdateCartQuantity={handleUpdateCartQuantity}
                onQuickView={setQuickViewProduct}
              />
            }
          />
          <Route
            path="/todays-catch"
            element={
              <TodaysCatchPage
                allProducts={ALL_PRODUCTS}
                wishlistIds={wishlistIds}
                cartItems={cartItems}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onUpdateCartQuantity={handleUpdateCartQuantity}
                onQuickView={setQuickViewProduct}
              />
            }
          />
          <Route
            path="/product/:productId"
            element={
              <ProductDetailPage
                allProducts={ALL_PRODUCTS}
                wishlistIds={wishlistIds}
                cartItems={cartItems}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onUpdateCartQuantity={handleUpdateCartQuantity}
                onQuickView={setQuickViewProduct}
              />
            }
          />
          <Route path="/about" element={<AboutQualityPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route
            path="*"
            element={
              <HomePage
                categories={CATEGORIES}
                allProducts={ALL_PRODUCTS}
                wishlistIds={wishlistIds}
                cartItems={cartItems}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onUpdateCartQuantity={handleUpdateCartQuantity}
                onQuickView={setQuickViewProduct}
              />
            }
          />
        </Routes>
      </main>

      <Footer onOpenInfoModal={(title, body) => setInfoModal({ title, body })} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <InfoModal modal={infoModal} onClose={() => setInfoModal(null)} />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
