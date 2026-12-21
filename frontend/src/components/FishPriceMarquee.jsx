import { TrendingUp, TrendingDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FishPriceMarquee({ products = [] }) {
  const tickerItems = products.filter((p) => p.todayLow && p.todayHigh);

  if (tickerItems.length === 0) return null;

  const renderItem = (item, copyIdx) => {
    const isUp = item.rateTrend !== 'down';
    return (
      <Link
        key={`${copyIdx}-${item.id}`}
        to={`/product/${item.id}`}
        className="inline-flex items-center gap-2.5 px-4 py-1.5 border-r border-white/10 hover:bg-white/10 transition-colors whitespace-nowrap group"
        title={`View ${item.name} (${item.primaryDock} — sample low/high rate)`}
      >
        <span className="font-heading text-xs font-semibold text-white group-hover:text-aqua transition-colors">
          {item.name}
        </span>

        <span className="text-xs font-bold text-aqua">₹{item.pricePerKg}/kg</span>

        <span
          className={`inline-flex items-center gap-0.5 text-[11px] font-semibold px-1.5 py-0.5 rounded ${
            isUp ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'
          }`}
        >
          {isUp ? (
            <TrendingUp className="w-3 h-3" aria-hidden="true" />
          ) : (
            <TrendingDown className="w-3 h-3" aria-hidden="true" />
          )}
          {isUp ? `+₹${item.rateDelta}` : `-₹${item.rateDelta}`}
        </span>

        <span className="text-[11px] text-slate-300">
          <span className="text-slate-400">Low</span>{' '}
          <span className="font-semibold text-white/90">₹{item.todayLow}</span>
          <span className="mx-1 text-white/30">•</span>
          <span className="text-slate-400">High</span>{' '}
          <span className="font-semibold text-white/90">₹{item.todayHigh}</span>
        </span>
      </Link>
    );
  };

  return (
    <section
      aria-label="Fish Market Rates Ticker"
      className="bg-[#042338] text-white border-b border-white/10 overflow-hidden"
    >
      <div className="marquee-wrapper w-full h-10 overflow-hidden flex items-center relative">
        <div className="marquee-track">
          {tickerItems.map((item) => renderItem(item, 'a'))}
          {tickerItems.map((item) => renderItem(item, 'b'))}
        </div>
      </div>
    </section>
  );
}
