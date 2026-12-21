export default function Logo({ variant = 'dark' }) {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-2 sm:gap-2.5 select-none">
      <div
        className={`relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl shadow-sm shrink-0 ${
          isLight
            ? 'bg-white/10 border border-white/20 text-aqua'
            : 'bg-gradient-to-br from-deep-ocean to-ocean text-white'
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 sm:w-6 sm:h-6"
          aria-hidden="true"
        >
          {/* Stylized ocean wave & fish emblem */}
          <path
            d="M5 17.5C8.5 12 15.5 10.5 22.5 13.5C25.5 14.8 28 16.5 31 14C29.5 17 29.5 19 31 22C28 19.5 25.5 21.2 22.5 22.5C15.5 25.5 8.5 24 5 18.5L3 18L5 17.5Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="11.5" cy="17.5" r="1.4" fill="#20A6A6" />
          <path
            d="M4 27.5C7.5 25.5 11.5 29.5 15.5 27.5C19.5 25.5 23.5 29.5 27.5 27.5C29.5 26.5 31 26.8 32 27.5"
            stroke="#20A6A6"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-base sm:text-xl font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-deep-ocean'
          }`}
        >
          MAHA<span className="text-aqua">Fresh</span>Catch
        </span>
        <span
          className={`text-[9px] sm:text-[10px] font-medium tracking-[0.12em] sm:tracking-[0.14em] uppercase mt-0.5 ${
            isLight ? 'text-white/65' : 'text-ocean/80'
          }`}
        >
          Coastal Market
        </span>
      </div>
    </div>
  );
}
