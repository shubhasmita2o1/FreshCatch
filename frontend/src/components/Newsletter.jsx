import { useState } from 'react';
import { Mail, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import SectionOutlines from './SectionOutlines';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!trimmed) {
      setStatus({
        type: 'error',
        message: 'Please enter your email address before subscribing.',
      });
      return;
    }

    if (!emailPattern.test(trimmed)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address (for example, name@example.com).',
      });
      return;
    }

    setStatus({
      type: 'success',
      message: `Thank you! "${trimmed}" has been recorded in this homepage preview.`,
    });
    setEmail('');
  };

  return (
    <section className="pt-14 pb-24 sm:pt-16 sm:pb-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-[1.5px] rounded-[25px] bg-gradient-to-r from-aqua/60 via-ocean/35 to-fresh-green/60 shadow-card-hover">
          <div className="py-12 sm:py-16 px-6 sm:px-10 rounded-3xl bg-gradient-to-br from-deep-ocean via-[#0B4F75] to-ocean text-white relative overflow-hidden">
            <SectionOutlines variant="catch" dark />

            {/* Subtle decorative wave glow */}
            <div
              className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-aqua/15 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-fresh-green/15 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-2xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 border border-white/20 text-aqua mb-5">
                <Mail className="w-6 h-6" aria-hidden="true" />
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                Stay Updated With Our Fresh Catch
              </h2>

              <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-xl mx-auto">
                Subscribe to receive seafood updates, special offers and new arrivals.
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 max-w-lg mx-auto flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status.message) setStatus({ type: '', message: '' });
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 px-5 py-3.5 rounded-full bg-white text-ink placeholder:text-slate-400 text-sm outline-none focus:ring-4 focus:ring-aqua/40 shadow-lg"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-aqua hover:bg-[#199191] text-white font-semibold text-sm shadow-lg shadow-aqua/30 transition-all shrink-0"
                >
                  Subscribe
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>

              {status.message && (
                <div
                  role="status"
                  className={`mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium ${
                    status.type === 'error'
                      ? 'bg-rose-500/20 text-rose-100 border border-rose-300/30'
                      : 'bg-fresh-green/25 text-emerald-50 border border-emerald-300/30'
                  }`}
                >
                  {status.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
