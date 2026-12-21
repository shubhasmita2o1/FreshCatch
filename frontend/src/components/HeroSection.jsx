import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Anchor,
  Clock,
  MapPin,
  ThermometerSnowflake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { DOCKS } from '../data/docks';

export default function HeroSection() {
  const [activeDockId, setActiveDockId] = useState('sassoon-dock');
  const [pointer, setPointer] = useState({ x: 65, y: 40 });
  const activeDock = DOCKS.find((d) => d.id === activeDockId) || DOCKS[0];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  };

  return (
    <section
      id="hero"
      aria-label="Hero Banner"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#04243A] text-white"
    >
      {/* Layered Seafood Backdrop Photography + Deep Ocean Vignette */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="/images/promo-seafood.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-[0.26] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#042237]/92 via-[#073B5C]/80 to-[#0A4A6B]/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#042237]/55 via-transparent to-[#042237]/75" />
      </div>

      {/* Interactive Cursor-Reactive Ocean Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        aria-hidden="true"
        style={{
          background: `radial-gradient(560px circle at ${pointer.x}% ${pointer.y}%, rgba(32, 166, 166, 0.24), rgba(78, 159, 112, 0.08) 42%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Hero Headline & CTAs */}
          <div className="lg:col-span-6 space-y-5">
            <div className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-white">
              <Anchor className="w-3.5 h-3.5 text-aqua shrink-0" aria-hidden="true" />
              <span>Direct From Sassoon Dock &amp; Mallet Bunder</span>
            </div>

            <h1 className="animate-fade-up-delay-1 font-heading text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.1] text-white">
              Fresh Catch From{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4EE1D5] via-aqua to-[#86EFAC]">
                Ocean
              </span>{' '}
              to Your Doorstep
            </h1>

            <p className="animate-fade-up-delay-2 text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-xl">
              Discover premium-quality fresh fish, prawns, and crabs landed daily at Mumbai&apos;s
              two iconic fishing harbours and delivered chilled to your home.
            </p>

            {/* Primary CTAs */}
            <div className="animate-fade-up-delay-2 flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/seafood"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-aqua hover:bg-[#199191] text-white font-semibold text-sm sm:text-base shadow-lg shadow-aqua/30 transition-all hover:-translate-y-0.5"
              >
                Shop Fresh Seafood
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/todays-catch"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-sm sm:text-base transition-all"
              >
                Explore Today&apos;s Catch
              </Link>
            </div>

            {/* Clean Trust Strip */}
            <div className="animate-fade-up-delay-3 pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-slate-200">
              <span className="inline-flex items-center gap-2">
                <ThermometerSnowflake className="w-4 h-4 text-aqua" />
                Chilled 0–4°C Handling
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-fresh-green" />
                Cleaned &amp; Custom Cut
              </span>
              <span className="inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-aqua" />
                Zero Preservatives
              </span>
            </div>
          </div>

          {/* Right Column: Dual Harbour Highlight + Vibrant Seafood Showcase */}
          <div className="lg:col-span-6 animate-fade-up-delay-2 space-y-4">
            <div className="relative rounded-[1.75rem] overflow-hidden border border-white/25 shadow-2xl bg-deep-ocean">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src="/images/hero-seafood.jpg"
                  alt="Fresh whole silver pomfret, kingfish steaks, jumbo tiger prawns, and crab on crushed ice"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              <div
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-deep-ocean/90 via-deep-ocean/40 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-deep-ocean text-xs font-semibold shadow-lg">
                <span className="w-2 h-2 rounded-full bg-fresh-green animate-pulse" />
                <span>{activeDock.name} Morning Landing</span>
              </div>

              <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                <div className="flex items-center gap-2 text-xs font-medium text-white/95">
                  <Clock className="w-3.5 h-3.5 text-aqua shrink-0" />
                  <span>{activeDock.landingWindow}</span>
                </div>
                <Link
                  to={activeDock.route}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-aqua hover:bg-[#199191] text-white text-xs font-semibold transition-colors shadow-md"
                >
                  View {activeDock.name} Catalog
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Highlighted Sassoon Dock & Mallet Bunder Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {DOCKS.map((dock) => {
                const isSelected = dock.id === activeDockId;
                return (
                  <div
                    key={dock.id}
                    onMouseEnter={() => setActiveDockId(dock.id)}
                    onFocus={() => setActiveDockId(dock.id)}
                    className={`group rounded-2xl p-3.5 transition-all duration-300 border backdrop-blur-md ${
                      isSelected
                        ? 'bg-white text-ink border-white shadow-xl -translate-y-0.5'
                        : 'bg-[#073452]/90 text-white border-white/20 hover:bg-[#083E61]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={dock.image}
                        alt={dock.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0 border border-white/20"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <Anchor className="w-3.5 h-3.5 shrink-0 text-aqua" />
                          <h2
                            className={`font-heading text-sm sm:text-base font-bold truncate ${
                              isSelected ? 'text-deep-ocean' : 'text-white'
                            }`}
                          >
                            {dock.name}
                          </h2>
                        </div>
                        <p
                          className={`inline-flex items-center gap-1 text-[11px] mt-0.5 truncate ${
                            isSelected ? 'text-ocean font-medium' : 'text-slate-300'
                          }`}
                        >
                          <MapPin className="w-3 h-3 shrink-0" />
                          {dock.shortTag}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {dock.highlights.slice(0, 3).map((fish) => (
                        <span
                          key={fish}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            isSelected
                              ? 'bg-light-bg text-deep-ocean'
                              : 'bg-white/10 text-slate-100'
                          }`}
                        >
                          {fish}
                        </span>
                      ))}
                    </div>

                    <div
                      className={`mt-3 pt-2.5 border-t flex items-center justify-between ${
                        isSelected ? 'border-slate-100' : 'border-white/15'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveDockId(dock.id)}
                        className={`text-[11px] font-semibold ${
                          isSelected ? 'text-aqua' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {isSelected ? 'Highlighted' : 'Preview Dock'}
                      </button>

                      <Link
                        to={dock.route}
                        className={`inline-flex items-center gap-1 text-xs font-bold transition-colors ${
                          isSelected
                            ? 'text-deep-ocean hover:text-aqua'
                            : 'text-aqua hover:text-white'
                        }`}
                      >
                        Explore Catch
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Coastal Wave Transition */}
      <div className="absolute bottom-0 inset-x-0 leading-none pointer-events-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-7 sm:h-11"
          preserveAspectRatio="none"
        >
          <path
            d="M0 28C240 56 480 0 720 28C960 56 1200 10 1440 28V56H0V28Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
