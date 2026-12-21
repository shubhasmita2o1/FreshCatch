import { useState } from 'react';
import { Compass, Fish, ShoppingBag, PackageCheck } from 'lucide-react';
import Reveal from './Reveal';
import SectionOutlines from './SectionOutlines';

const STEPS = [
  {
    step: '01',
    icon: Compass,
    title: 'Explore Seafood',
    description: 'Browse our seafood collection.',
    detail:
      'Filter by coastal species, freshwater cuts, or landing harbour (Sassoon Dock or Mallet Bunder).',
  },
  {
    step: '02',
    icon: Fish,
    title: 'Choose Your Catch',
    description: 'Select your favourite products.',
    detail:
      'Pick whole cleaned fish, curry-cut steaks, skinless fillets, or deveined prawns tailored to your recipe.',
  },
  {
    step: '03',
    icon: ShoppingBag,
    title: 'Place Your Order',
    description: 'Add products to your cart.',
    detail:
      'Review quantities and pack details in your interactive cart drawer before preparing for dispatch.',
  },
  {
    step: '04',
    icon: PackageCheck,
    title: 'Fresh Delivery',
    description: 'Receive your seafood at your doorstep.',
    detail:
      'Delivered chilled in insulated boxes with gel ice packs so your catch reaches you kitchen-ready.',
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const current = STEPS[activeStep];

  return (
    <section className="relative overflow-hidden py-16 sm:py-20 bg-light-bg">
      <SectionOutlines variant="steps" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-aqua mb-2">
              Simple &amp; Seamless
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-deep-ocean tracking-tight">
              How It Works
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Click or hover any step to follow how your seafood travels from harbour to home.
            </p>
          </div>
        </Reveal>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-5 lg:gap-7">
          {/* Desktop progress track */}
          <div
            className="hidden md:block absolute top-11 left-[12.5%] right-[12.5%] h-1 bg-slate-200 rounded-full overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full bg-gradient-to-r from-aqua to-ocean transition-all duration-500 rounded-full"
              style={{ width: `${(activeStep / (STEPS.length - 1)) * 100}%` }}
            />
          </div>

          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = activeStep === idx;
            return (
              <Reveal key={item.step} delay={idx * 80}>
                <button
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`w-full text-left md:text-center relative flex md:flex-col items-start md:items-center gap-4 md:gap-0 p-5 md:p-4 rounded-2xl transition-all duration-300 ${
                    isSelected
                      ? 'bg-white shadow-card-hover ring-2 ring-aqua/40 -translate-y-1'
                      : 'bg-white/70 md:bg-transparent hover:bg-white/90'
                  }`}
                >
                  <div
                    className={`relative z-10 shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-2xl border flex items-center justify-center transition-all duration-300 ${
                      isSelected
                        ? 'bg-deep-ocean border-deep-ocean text-white scale-105 shadow-lg'
                        : 'bg-white border-slate-200 text-ocean shadow-card'
                    }`}
                  >
                    <Icon className="w-7 h-7" aria-hidden="true" />
                    <span
                      className={`absolute -top-2 -right-2 w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shadow-sm transition-colors ${
                        isSelected ? 'bg-aqua text-white' : 'bg-deep-ocean text-white'
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>

                  <div className="md:mt-5">
                    <h3 className="font-heading text-base sm:text-lg font-semibold text-deep-ocean">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Active Step Detail Callout */}
        <div className="mt-8 max-w-2xl mx-auto p-[1px] rounded-2xl bg-gradient-to-r from-aqua/50 via-ocean/30 to-fresh-green/50 shadow-card">
          <div className="bg-white rounded-[15px] px-5 py-4 flex items-center gap-4 transition-all duration-300">
            <span className="px-3 py-1 rounded-full bg-aqua/15 text-deep-ocean font-heading text-xs font-bold shrink-0">
              Step {current.step}
            </span>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{current.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
