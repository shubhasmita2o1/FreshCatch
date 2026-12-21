import { Anchor, Award, ShieldCheck, Truck } from 'lucide-react';

const REASONS = [
  {
    icon: Anchor,
    title: 'Freshness You Can Trust',
    description:
      'Sourced daily from trusted coastal harbours and river fisheries with careful temperature control.',
    accent: 'text-aqua bg-aqua/10',
  },
  {
    icon: Award,
    title: 'Premium Quality Seafood',
    description:
      'Hand-selected whole fish, steaks, prawns, and crabs chosen for firm texture and natural flavour.',
    accent: 'text-ocean bg-ocean/10',
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic Handling & Packaging',
    description:
      'Cleaned with potable water, neatly cut to order, and sealed in food-grade chilled packs.',
    accent: 'text-fresh-green bg-fresh-green/10',
  },
  {
    icon: Truck,
    title: 'Reliable Delivery',
    description:
      'Insulated cold-chain dispatch designed to bring seafood to your doorstep cool and ready to cook.',
    accent: 'text-deep-ocean bg-deep-ocean/10',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-aqua mb-2">
            The MAHAFreshCatch Standard
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-deep-ocean tracking-tight">
            Why Choose MAHAFreshCatch
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Thoughtful sourcing, clean preparation, and dependable cold-chain care in every order.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group p-6 rounded-2xl bg-light-bg border border-slate-100 hover:bg-white hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${item.accent}`}
                >
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-deep-ocean">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
