import { Link } from 'react-router-dom';
import { Anchor, ArrowRight } from 'lucide-react';
import WhyChooseUs from '../components/WhyChooseUs';
import QualitySection from '../components/QualitySection';
import Testimonials from '../components/Testimonials';
import { DOCKS } from '../data/docks';

export default function AboutQualityPage() {
  return (
    <div>
      <section className="bg-gradient-to-r from-deep-ocean to-ocean text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-aqua mb-2">
            Our Sourcing &amp; Care
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-2xl">
            From Mumbai&apos;s Iconic Docks to Your Kitchen
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            MAHAFreshCatch sources daily across Sassoon Dock and Mallet Bunder alongside trusted
            freshwater fisheries, combining traditional coastal expertise with hygienic cold-chain
            preparation.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {DOCKS.map((dock) => (
              <Link
                key={dock.id}
                to={dock.route}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-aqua border border-white/20 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <Anchor className="w-4 h-4 text-aqua" />
                Explore {dock.name}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <QualitySection />
      <Testimonials />
    </div>
  );
}
