import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AnnouncementBar() {
  return (
    <div className="bg-deep-ocean text-white text-xs sm:text-sm py-2 px-4 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
        <span className="inline-flex items-center gap-1.5 font-medium tracking-wide text-white/95">
          <Sparkles className="w-3.5 h-3.5 text-aqua shrink-0" aria-hidden="true" />
          Fresh Seafood Delivered to Your Doorstep • Sassoon Dock &amp; Mallet Bunder Catch
        </span>
        <span className="hidden sm:inline text-white/40" aria-hidden="true">
          |
        </span>
        <Link
          to="/todays-catch"
          className="inline-flex items-center gap-1 font-semibold text-aqua hover:text-white transition-colors underline-offset-4 hover:underline"
        >
          Explore Today&apos;s Catch
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
