import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Anchor, Clock, MapPin, ArrowRight, Waves } from 'lucide-react';
import { DOCKS } from '../data/docks';
import Reveal from './Reveal';
import SectionOutlines from './SectionOutlines';

export default function DockSection({ totalCatalogCount }) {
  const [hoveredDock, setHoveredDock] = useState(null);

  return (
    <section id="harbours" className="relative overflow-hidden py-16 sm:py-20 bg-white border-b border-slate-100">
      <SectionOutlines variant="dock" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-aqua mb-2">
                <Waves className="w-3.5 h-3.5" aria-hidden="true" />
                Catch Landing Harbours
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-deep-ocean tracking-tight">
                Sourced From Sassoon Dock &amp; Mallet Bunder
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                Our seafood is landed daily at Mumbai&apos;s iconic coastal harbours. Choose either
                harbour category below to browse the complete {totalCatalogCount}-item seafood
                catalog and daily catch.
              </p>
            </div>

            <Link
              to="/seafood"
              className="self-start md:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-bg hover:bg-aqua/15 border border-slate-200 text-xs font-semibold text-deep-ocean transition-colors"
            >
              Compare All Harbours
              <ArrowRight className="w-3.5 h-3.5 text-ocean" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {DOCKS.map((dock, idx) => {
            const isHighlighted = hoveredDock === dock.id;
            return (
              <Reveal key={dock.id} delay={idx * 120}>
                <div className="p-[1.5px] rounded-3xl bg-gradient-to-br from-aqua/50 via-ocean/25 to-fresh-green/50 hover:from-aqua hover:via-ocean/60 hover:to-fresh-green transition-all duration-300 shadow-card hover:shadow-card-hover hover:-translate-y-1 h-full">
                  <Link
                    to={dock.route}
                    onMouseEnter={() => setHoveredDock(dock.id)}
                    onMouseLeave={() => setHoveredDock(null)}
                    className="group relative flex flex-col sm:flex-row overflow-hidden rounded-[23px] bg-white transition-all duration-300 h-full"
                  >
                  {/* Harbour Photo */}
                  <div className="relative sm:w-5/12 aspect-[16/10] sm:aspect-auto min-h-[220px] overflow-hidden bg-deep-ocean">
                    <img
                      src={dock.image}
                      alt={`${dock.name} fishing harbour in Mumbai`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean/80 via-deep-ocean/20 to-transparent" />
                    <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-deep-ocean/85 backdrop-blur-md text-white text-[11px] font-semibold border border-white/15">
                      <Anchor className="w-3 h-3 text-aqua" />
                      <span>Harbour Category</span>
                    </div>
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-aqua">
                        <MapPin className="w-3 h-3 shrink-0" />
                        {dock.shortTag}
                      </span>
                    </div>
                  </div>

                  {/* Harbour Details */}
                  <div className="sm:w-7/12 p-5 sm:p-6 flex flex-col justify-between bg-white group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-light-bg transition-colors">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-heading text-xl sm:text-2xl font-bold text-deep-ocean group-hover:text-ocean transition-colors">
                          {dock.name}
                        </h3>
                        <span
                          className={`w-2.5 h-2.5 rounded-full transition-transform duration-300 ${
                            isHighlighted ? 'bg-fresh-green scale-125' : 'bg-aqua'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-xs font-semibold text-ocean mt-0.5">{dock.subtitle}</p>

                      <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-light-bg border border-slate-200/70 text-[11px] font-medium text-slate-600">
                        <Clock className="w-3.5 h-3.5 text-aqua" />
                        {dock.landingWindow}
                      </div>

                      <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {dock.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {dock.highlights.map((fish) => (
                          <span
                            key={fish}
                            className="px-2.5 py-0.5 rounded-full bg-aqua/10 text-deep-ocean text-[11px] font-medium"
                          >
                            {fish}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-500">
                        Full {totalCatalogCount}-item catalog inside
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-deep-ocean group-hover:text-aqua transition-colors">
                        Browse {dock.name}
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
