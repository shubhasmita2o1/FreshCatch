import { MapPin, ChevronDown, Check } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const PRESET_LOCATIONS = [
  { city: 'Mumbai', pin: '400001' },
  { city: 'Pune', pin: '411001' },
  { city: 'Bengaluru', pin: '560001' },
  { city: 'Hyderabad', pin: '500001' },
  { city: 'Chennai', pin: '600001' },
  { city: 'Kochi', pin: '682001' },
];

export default function LocationSelector({ location, onLocationChange }) {
  const [open, setOpen] = useState(false);
  const [pinInput, setPinInput] = useState(location.pin);
  const [error, setError] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    setPinInput(location.pin);
  }, [location.pin]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleApplyPin = (e) => {
    e.preventDefault();
    const cleaned = pinInput.trim();
    if (!/^\d{6}$/.test(cleaned)) {
      setError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    setError('');
    const matched = PRESET_LOCATIONS.find((loc) => loc.pin === cleaned);
    onLocationChange({
      pin: cleaned,
      city: matched ? matched.city : 'Custom PIN',
    });
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200/90 bg-light-bg/70 hover:bg-white hover:border-ocean/40 transition-all text-left group"
        aria-expanded={open}
        aria-label="Select delivery PIN code"
      >
        <MapPin className="w-4 h-4 text-aqua shrink-0 group-hover:scale-105 transition-transform" />
        <div className="leading-tight">
          <span className="block text-[10px] uppercase tracking-wider font-semibold text-slate-400">
            Deliver to
          </span>
          <span className="flex items-center gap-1 text-xs font-semibold text-deep-ocean whitespace-nowrap">
            {location.city} • {location.pin}
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </span>
        </div>
      </button>

      {open && (
        <div className="absolute left-0 sm:right-0 sm:left-auto top-full mt-2 w-72 bg-white rounded-2xl shadow-card-hover border border-slate-100 p-4 z-50">
          <p className="font-heading text-sm font-semibold text-deep-ocean">
            Select Delivery Location
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Enter a 6-digit PIN code (demonstration preview).
          </p>

          <form onSubmit={handleApplyPin} className="mt-3 flex gap-2">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value.replace(/\D/g, ''));
                if (error) setError('');
              }}
              placeholder="e.g. 400001"
              className="flex-1 min-w-0 px-3 py-2 text-sm bg-light-bg border border-slate-200 rounded-xl focus:border-aqua focus:bg-white outline-none"
              aria-label="Enter 6-digit PIN code"
            />
            <button
              type="submit"
              className="px-3.5 py-2 text-xs font-semibold bg-deep-ocean hover:bg-ocean text-white rounded-xl transition-colors shrink-0"
            >
              Apply
            </button>
          </form>
          {error && <p className="text-xs text-rose-600 mt-1.5">{error}</p>}

          <div className="mt-3 pt-3 border-t border-slate-100">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Quick Select Cities
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {PRESET_LOCATIONS.map((item) => {
                const active = location.pin === item.pin;
                return (
                  <button
                    key={item.pin}
                    type="button"
                    onClick={() => {
                      onLocationChange(item);
                      setError('');
                      setOpen(false);
                    }}
                    className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      active
                        ? 'bg-aqua/15 text-deep-ocean font-semibold'
                        : 'bg-light-bg hover:bg-slate-100 text-ink'
                    }`}
                  >
                    <span>{item.city}</span>
                    {active ? (
                      <Check className="w-3.5 h-3.5 text-aqua" />
                    ) : (
                      <span className="text-[10px] text-slate-400">{item.pin}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
