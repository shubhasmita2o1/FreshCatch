import { Star, Quote, Info } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-aqua mb-2">
              Community Voices
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-deep-ocean tracking-tight">
              What Seafood Lovers Say
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Previewing customer experiences across Indian coastal and metro kitchens.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-light-bg border border-slate-200/80 text-xs text-slate-600 self-start md:self-auto">
            <Info className="w-3.5 h-3.5 text-ocean shrink-0" aria-hidden="true" />
            <span>Sample demonstration reviews until verified customer reviews are live</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between p-6 rounded-2xl bg-light-bg border border-slate-100 hover:bg-white hover:shadow-card-hover transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < item.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'fill-slate-200 text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-aqua/50" aria-hidden="true" />
                </div>

                <p className="text-sm text-ink/90 leading-relaxed">&ldquo;{item.review}&rdquo;</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center gap-3">
                {/* Clean profile avatar */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-deep-ocean to-aqua text-white font-heading text-xs font-bold flex items-center justify-center shrink-0 shadow-sm">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading text-sm font-semibold text-deep-ocean truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-500 truncate">
                    {item.city} • {item.highlight}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
