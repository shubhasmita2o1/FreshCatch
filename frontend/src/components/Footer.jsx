import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer({ onOpenInfoModal }) {
  const exploreLinks = [
    { label: 'Home', to: '/' },
    { label: 'All Seafood', to: '/seafood' },
    { label: 'Sassoon Dock', to: '/dock/sassoon-dock' },
    { label: 'Mallet Bunder', to: '/dock/mallet-bunder' },
    { label: "Today's Catch", to: '/todays-catch' },
  ];

  const supportLinks = [
    { label: 'Contact Us', to: '/support#contact' },
    { label: 'FAQs', to: '/support#faqs' },
    { label: 'Shipping Policy', to: '/support#shipping' },
    { label: 'Returns Policy', to: '/support#returns' },
  ];

  const infoLinks = [
    { label: 'About Us & Quality', to: '/about' },
    { label: 'Privacy Policy', to: '/support#privacy' },
    { label: 'Terms & Conditions', to: '/support#terms' },
  ];

  const paymentPlaceholders = ['UPI', 'Visa', 'Mastercard', 'RuPay', 'NetBanking'];

  return (
    <footer className="relative bg-deep-ocean text-slate-200">
      {/* Coastal Wave Transition at Start of Footer (mirrors Hero ending wave) */}
      <div
        className="absolute -top-7 sm:-top-11 inset-x-0 leading-none pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-7 sm:h-11"
          preserveAspectRatio="none"
        >
          <path
            d="M0 28C240 56 480 0 720 28C960 56 1200 10 1440 28V56H0V28Z"
            fill="#073B5C"
          />
          <path
            d="M0 28C240 56 480 0 720 28C960 56 1200 10 1440 28"
            stroke="#20A6A6"
            strokeOpacity="0.4"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-14 sm:pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand & Description */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" />
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              A premium Indian online fish and seafood marketplace delivering fresh ocean catch
              from Sassoon Dock and Mallet Bunder alongside freshwater delicacies to your doorstep.
            </p>

            {/* Configurable placeholder contact details */}
            <div className="space-y-2 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-aqua shrink-0" aria-hidden="true" />
                <span>+91 00000 00000 (Contact Placeholder)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-aqua shrink-0" aria-hidden="true" />
                <span>care@mahafreshcatch.example (Placeholder)</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-aqua shrink-0 mt-0.5" aria-hidden="true" />
                <span>Sassoon Dock &amp; Mallet Bunder Coastal Hub, Mumbai (Placeholder)</span>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              {[
                { name: 'Instagram', icon: Instagram },
                { name: 'Facebook', icon: Facebook },
                { name: 'Twitter', icon: Twitter },
                { name: 'YouTube', icon: Youtube },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <button
                    key={social.name}
                    type="button"
                    onClick={() =>
                      onOpenInfoModal(
                        `${social.name} — MAHAFreshCatch`,
                        `Placeholder social link for MAHAFreshCatch on ${social.name}.`
                      )
                    }
                    aria-label={social.name}
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-aqua text-white flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-slate-300 hover:text-aqua transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              {supportLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-slate-300 hover:text-aqua transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Information */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Information
            </h3>
            <ul className="space-y-2.5 text-sm">
              {infoLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-slate-300 hover:text-aqua transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                Accepted Payment Modes (Visual Placeholders)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {paymentPlaceholders.map((mode) => (
                  <span
                    key={mode}
                    className="px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-[11px] font-semibold text-slate-200"
                  >
                    {mode}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} MAHAFreshCatch. All rights reserved. Frontend Storefront
            Preview.
          </p>
          <p>Fresh From the Ocean to Your Doorstep</p>
        </div>
      </div>
    </footer>
  );
}
