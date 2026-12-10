import { CheckCircle2, ShieldCheck, Droplets, Snowflake, HeartHandshake } from 'lucide-react';

const QUALITY_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Quality-Focused Sourcing',
    text: 'Partnering directly with trusted coastal landing hubs and inland fisheries for daily catch selection.',
  },
  {
    icon: Droplets,
    title: 'Careful Seafood Handling',
    text: 'Cleaned, trimmed, and portioned with potable water on sanitized stainless-steel surfaces.',
  },
  {
    icon: Snowflake,
    title: 'Hygienic Packaging & Cold Chain',
    text: 'Vacuum-sealed packs cushioned with food-safe gel ice to keep texture and freshness intact.',
  },
  {
    icon: HeartHandshake,
    title: 'Freshness & Customer Satisfaction',
    text: 'Transparent weight labelling, clear regional naming, and dedicated support on every order.',
  },
];

export default function QualitySection() {
  return (
    <section id="quality" className="py-16 sm:py-22 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Image Column */}
          <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[380px] bg-slate-100">
            <img
              src="/images/quality-packaging.jpg"
              alt="Vacuum-sealed fresh fish fillets and prawns packed with chilled gel ice inside an insulated delivery box"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-fresh-green/15 text-fresh-green flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-deep-ocean">
                    Chilled, Sealed &amp; Kitchen-Ready
                  </p>
                  <p className="text-xs text-slate-600">
                    Packed in insulated boxes with gel ice packs for freshness-focused delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-aqua mb-2">
              Trust &amp; Handling Care
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-deep-ocean tracking-tight">
              Crafted Around Cleanliness, Care &amp; Freshness
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Great seafood starts long before it reaches your stove. Every batch at MAHAFreshCatch
              is handled with disciplined temperature care and hygienic preparation from dock to
              doorstep.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {QUALITY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-2xl bg-light-bg border border-slate-100"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-white text-ocean flex items-center justify-center shadow-sm">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-sm font-semibold text-deep-ocean">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
