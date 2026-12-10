import { useState } from 'react';
import { ChevronDown, Mail, Phone, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'Where is MAHAFreshCatch seafood sourced from?',
    a: 'Our marine catch is sourced daily from Mumbai’s Sassoon Dock and Mallet Bunder (Bhaucha Dhakka) harbours, alongside select freshwater river fisheries.',
  },
  {
    q: 'Do Sassoon Dock and Mallet Bunder carry the full seafood catalog?',
    a: 'Yes! Both harbour categories give you access to our full catalog of sea fish, premium fish, prawns, crabs, shellfish, freshwater cuts, ready-to-cook marinades, and dried fish.',
  },
  {
    q: 'How is the seafood cleaned and packed?',
    a: 'Every batch is cleaned with potable water, trimmed or cut to preference, vacuum-sealed in food-grade packs, and insulated with chilled gel ice packs.',
  },
  {
    q: 'Are the prices and ratings shown on the site live?',
    a: 'This frontend storefront displays sample demonstration pricing, discounts, and sample reviews for preview purposes without live checkout or payments.',
  },
];

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()) || !form.message.trim()) {
      setStatus({
        type: 'error',
        text: 'Please fill in your name, a valid email address, and your message.',
      });
      return;
    }
    setStatus({
      type: 'success',
      text: 'Thank you! Your inquiry has been recorded in this frontend preview.',
    });
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="bg-light-bg min-h-[75vh]">
      <section className="bg-gradient-to-r from-deep-ocean to-ocean text-white py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-aqua mb-2">
            Customer Care &amp; Policies
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">
            Support, FAQs &amp; Policies
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-200 max-w-2xl">
            Find answers about our Sassoon Dock &amp; Mallet Bunder sourcing, hygienic packaging, and
            storefront policy placeholders.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pb-24 space-y-12">
        {/* FAQs + Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <section id="faqs" className="lg:col-span-7 space-y-4">
            <h2 className="font-heading text-2xl font-bold text-deep-ocean">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-card"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-heading text-sm sm:text-base font-semibold text-deep-ocean"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-ocean shrink-0 transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section id="contact" className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-card">
            <h2 className="font-heading text-xl font-bold text-deep-ocean">Contact Us</h2>
            <p className="text-xs text-slate-500 mt-1">
              Configurable contact details &amp; preview form (no backend submission).
            </p>

            <div className="mt-4 space-y-2 text-xs text-slate-600 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-aqua" />
                <span>+91 00000 00000 (Placeholder)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-aqua" />
                <span>care@mahafreshcatch.example (Placeholder)</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-aqua" />
                <span>Sassoon Dock &amp; Mallet Bunder Hub, Mumbai</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-light-bg border border-slate-200 text-sm outline-none focus:border-aqua"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-light-bg border border-slate-200 text-sm outline-none focus:border-aqua"
              />
              <textarea
                rows={3}
                placeholder="How can we help?"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-light-bg border border-slate-200 text-sm outline-none focus:border-aqua"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-deep-ocean hover:bg-ocean text-white text-sm font-semibold transition-colors"
              >
                Send Message
              </button>

              {status.text && (
                <div
                  className={`flex items-center gap-2 text-xs font-medium p-2.5 rounded-xl ${
                    status.type === 'error'
                      ? 'bg-rose-50 text-rose-700'
                      : 'bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {status.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}
            </form>
          </section>
        </div>

        {/* Policy Placeholders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section id="shipping" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card">
            <h3 className="font-heading text-lg font-semibold text-deep-ocean">
              Shipping &amp; Cold-Chain Policy
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Orders are packed in insulated food-grade boxes with chilled gel packs to preserve
              freshness across serviceability zones.
            </p>
          </section>

          <section id="returns" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card">
            <h3 className="font-heading text-lg font-semibold text-deep-ocean">
              Returns &amp; Replacement Policy
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Configurable placeholder policy for quality concerns or temperature-compromised
              deliveries prior to production launch.
            </p>
          </section>

          <section id="privacy" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card">
            <h3 className="font-heading text-lg font-semibold text-deep-ocean">Privacy Policy</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Placeholder privacy notice. This frontend application does not collect, store, or
              transmit personal data or payment credentials.
            </p>
          </section>

          <section id="terms" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card">
            <h3 className="font-heading text-lg font-semibold text-deep-ocean">
              Terms &amp; Conditions
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Placeholder terms and conditions notice for the MAHAFreshCatch storefront demonstration.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
