"use client";

import { useState } from "react";
import {
  FaEnvelope,
  FaLeaf,
  FaTruck,
  FaTag,
  FaApple,
  FaGooglePlay,
  FaMobileAlt,
  FaStar,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

const perks = [
  { id: 1, label: "Fresh Picks Weekly", icon: FaLeaf },
  { id: 2, label: "Free Delivery Codes", icon: FaTruck },
  { id: 3, label: "Members-Only Deals", icon: FaTag },
];

const stores = [
  { id: 1, small: "Download on", big: "App Store", icon: FaApple },
  { id: 2, small: "Get it on", big: "Google Play", icon: FaGooglePlay },
];

export default function NewsLetter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;

    // call API
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-gray-50 via-white to-emerald-50/60 p-5 shadow-sm ring-1 ring-emerald-100 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-stretch">
          {/* ========== الجزء الشمال: النشرة البريدية ========== */}
          <div className="flex flex-1 flex-col justify-center">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-md shadow-emerald-500/30">
                <FaEnvelope className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  Newsletter
                </p>
                <p className="text-xs text-gray-500">50,000+ subscribers</p>
              </div>
            </div>

            <h2 className="mt-5 text-2xl font-bold text-gray-900 sm:text-3xl">
              Get the Freshest Updates{" "}
              <span className="text-emerald-600">Delivered Free</span>
            </h2>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              Weekly recipes, seasonal offers & exclusive member perks.
            </p>

            {/* المميزات */}
            <div className="mt-5 flex flex-wrap gap-2">
              {perks.map((perk) => {
                const PerkIcon = perk.icon;
                return (
                  <span
                    key={perk.id}
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm sm:text-sm"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <PerkIcon className="h-2.5 w-2.5" />
                    </span>
                    {perk.label}
                  </span>
                );
              })}
            </div>

            {/* الفورم */}
            <form
              onSubmit={(e) => handleSubmit(e)}
              className="mt-6 flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full flex-1 rounded-full border border-gray-200 bg-white px-5 py-3 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
              >
                Subscribe
                <FaArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>

            <p
              className={`mt-3 flex items-center gap-1.5 text-xs ${
                subscribed ? "text-emerald-600" : "text-gray-400"
              }`}
            >
              {subscribed ? (
                <>
                  <FaCheckCircle className="h-3 w-3" />
                  Thanks! You're subscribed.
                </>
              ) : (
                "Unsubscribe anytime. No spam, ever."
              )}
            </p>
          </div>

          {/* الفاصل (يظهر على الديسكتوب بس) */}
          <div className="hidden w-px bg-gray-200 lg:block" />

          {/* ========== الجزء اليمين: كارت التطبيق ========== */}
          <div className="relative flex w-full flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 via-gray-900 to-slate-800 p-6 text-white shadow-xl sm:p-8 lg:w-[380px] lg:shrink-0">
            {/* الوهج الزخرفي */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-500/20 blur-2xl" />

            <span className="relative inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              <FaMobileAlt className="h-3 w-3" />
              Mobile App
            </span>

            <h3 className="relative mt-4 text-xl font-bold sm:text-2xl">
              Shop Faster on Our App
            </h3>
            <p className="relative mt-2 text-sm text-gray-400">
              Get app-exclusive deals & 15% off your first order.
            </p>

            {/* أزرار المتاجر */}
            <div className="relative mt-6 flex flex-col gap-3">
              {stores.map((store) => {
                const StoreIcon = store.icon;
                return (
                  <a
                    key={store.id}
                    href="#"
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition hover:bg-white/10"
                  >
                    <StoreIcon className="h-6 w-6 shrink-0" />
                    <span className="flex flex-col leading-tight">
                      <span className="text-[10px] uppercase tracking-wide text-gray-400">
                        {store.small}
                      </span>
                      <span className="text-sm font-semibold">{store.big}</span>
                    </span>
                  </a>
                );
              })}
            </div>

            {/* التقييم */}
            <div className="relative mt-6 flex flex-wrap items-center gap-2 text-sm">
              <div className="flex text-yellow-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar key={i} className="h-3.5 w-3.5" />
                ))}
              </div>
              <span className="text-gray-300">4.9 · 100K+ downloads</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}