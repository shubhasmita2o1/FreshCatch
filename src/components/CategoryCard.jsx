import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CategoryCard({ category, isActive = false }) {
  return (
    <div
      className={`p-[1px] rounded-2xl transition-all duration-300 h-full ${
        isActive
          ? 'bg-gradient-to-br from-aqua via-ocean/60 to-fresh-green shadow-card-hover -translate-y-1'
          : 'bg-gradient-to-br from-aqua/45 via-ocean/20 to-fresh-green/45 hover:from-aqua/85 hover:via-ocean/50 hover:to-fresh-green/85 shadow-card hover:shadow-card-hover hover:-translate-y-1.5'
      }`}
    >
      <Link
        to={`/seafood?category=${category.id}`}
        className="group text-left bg-white rounded-[15px] overflow-hidden flex flex-col h-full"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean/50 via-transparent to-transparent opacity-60 group-hover:opacity-75 transition-opacity" />
          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-semibold text-deep-ocean">
            {category.itemCount}
          </span>
        </div>

        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-heading text-base sm:text-lg font-semibold text-deep-ocean group-hover:text-ocean transition-colors">
              {category.name}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {category.shortDesc}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-ocean group-hover:text-aqua transition-colors">
            <span>Explore Category</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </div>
  );
}
