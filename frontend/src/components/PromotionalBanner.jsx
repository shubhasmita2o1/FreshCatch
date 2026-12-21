import { ArrowRight, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

export default function PromotionalBanner() {
  return (
    <section className="py-8 sm:py-12 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="p-[1.5px] rounded-[25px] bg-gradient-to-r from-aqua/65 via-ocean/35 to-fresh-green/65 shadow-card-hover">
            <div className="relative rounded-3xl overflow-hidden bg-deep-ocean text-white group">
            <img
              src="/images/promo-seafood.jpg"
              alt="Fresh Indian prawns, seer fish steaks, and green mussels on crushed ice"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-deep-ocean/95 via-deep-ocean/85 to-ocean/35" />

            <div className="relative px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua/20 border border-aqua/40 text-aqua text-xs font-semibold uppercase tracking-wider mb-4">
                <Waves className="w-3.5 h-3.5" aria-hidden="true" />
                Coastal Collection
              </div>

              <h2 className="font-heading text-2xl sm:text-4xl font-bold leading-tight text-white">
                Seafood Lovers, Your Fresh Catch Awaits!
              </h2>

              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
                Explore a delicious selection of premium fish and seafood landed fresh across
                Sassoon Dock and Mallet Bunder.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/seafood"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-aqua hover:bg-[#199191] text-white font-semibold text-sm sm:text-base shadow-lg shadow-aqua/25 transition-all hover:-translate-y-0.5"
                >
                  Explore Seafood
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-sm sm:text-base transition-all"
                >
                  Our Sourcing Standards
                </Link>
              </div>
            </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
