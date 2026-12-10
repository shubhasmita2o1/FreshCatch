import HeroSection from '../components/HeroSection';
import DockSection from '../components/DockSection';
import CategorySection from '../components/CategorySection';
import ProductSection from '../components/ProductSection';
import PromotionalBanner from '../components/PromotionalBanner';
import BestSellerSection from '../components/BestSellerSection';
import HowItWorks from '../components/HowItWorks';
import Newsletter from '../components/Newsletter';

export default function HomePage({
  categories,
  allProducts,
  wishlistIds,
  cartItems,
  onToggleWishlist,
  onAddToCart,
  onUpdateCartQuantity,
  onQuickView,
}) {
  return (
    <>
      <HeroSection />

      <DockSection totalCatalogCount={allProducts.length} />

      <CategorySection categories={categories} />

      <ProductSection
        allProducts={allProducts}
        wishlistIds={wishlistIds}
        cartItems={cartItems}
        onToggleWishlist={onToggleWishlist}
        onAddToCart={onAddToCart}
        onUpdateCartQuantity={onUpdateCartQuantity}
        onQuickView={onQuickView}
      />

      <PromotionalBanner />

      <BestSellerSection
        products={allProducts}
        wishlistIds={wishlistIds}
        cartItems={cartItems}
        onToggleWishlist={onToggleWishlist}
        onAddToCart={onAddToCart}
        onUpdateCartQuantity={onUpdateCartQuantity}
      />

      <HowItWorks />

      <Newsletter />
    </>
  );
}
