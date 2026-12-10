import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CategoryCard from './CategoryCard';
import Reveal from './Reveal';
import SectionOutlines from './SectionOutlines';

export default function CategorySection({ categories }) {
  return (
    <section id="categories" className="relative overflow-hidden py-16 sm:py-20 bg-light-bg">
      <SectionOutlines variant="categories" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-aqua mb-2">
                Curated Varieties
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-deep-ocean tracking-tight">
                Shop by Category
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                Explore clean, kitchen-ready coastal catch, freshwater classics, shellfish, and
                ready-to-cook marinades.
              </p>
            </div>
            <Link
              to="/seafood"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white border border-slate-200 text-deep-ocean hover:border-aqua hover:text-ocean transition-colors"
            >
              View Full Catalog
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {categories.map((category, idx) => (
            <Reveal key={category.id} delay={(idx % 4) * 75}>
              <CategoryCard category={category} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
