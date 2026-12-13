import Link from "next/link";
import {
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaCreditCard,
} from "react-icons/fa6";
import { BsCart3 } from "react-icons/bs";
import { FaTruck, FaUndoAlt, FaShieldAlt, FaHeadset } from "react-icons/fa";

const features = [
  {
    id: 1,
    title: "Free Shipping",
    description: "On orders over 500 EGP",
    icon: FaTruck,
  },
  {
    id: 2,
    title: "Easy Returns",
    description: "14-day return policy",
    icon: FaUndoAlt,
  },
  {
    id: 3,
    title: "Secure Payment",
    description: "100% secure checkout",
    icon: FaShieldAlt,
  },
  {
    id: 4,
    title: "24/7 Support",
    description: "Contact us anytime",
    icon: FaHeadset,
  },
];

const footerLinks = [
  {
    title: "Shop",
    links: [
      { name: "All Products", href: "/products" },
      { name: "Categories", href: "/categories" },
      { name: "Brands", href: "/brands" },
      { name: "Electronics", href: "/electronics" },
      { name: "Men's Fashion", href: "/mens-fashion" },
      { name: "Women's Fashion", href: "/womens-fashion" },
    ],
  },
  {
    title: "Account",
    links: [
      { name: "My Account", href: "/account" },
      { name: "Order History", href: "/orders" },
      { name: "Wishlist", href: "/wishlist" },
      { name: "Shopping Cart", href: "/cart" },
      { name: "Sign In", href: "/signin" },
      { name: "Create Account", href: "/signup" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Contact Us", href: "/contact" },
      { name: "Help Center", href: "/help" },
      { name: "Shipping Info", href: "/shipping" },
      { name: "Returns & Refunds", href: "/returns" },
      { name: "Track Order", href: "/track-order" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

const socialLinks = [
  { name: "Facebook", href: "#", icon: FaFacebookF },
  { name: "Twitter", href: "#", icon: FaTwitter },
  { name: "Instagram", href: "#", icon: FaInstagram },
  { name: "YouTube", href: "#", icon: FaYoutube },
];

const paymentMethods = ["Visa", "Mastercard", "PayPal"];

export default function Footer() {
  return (
    <>
      <section className="border-t border-b border-green-100 bg-green-50/60">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="flex flex-wrap items-center gap-y-6 lg:justify-between">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex w-full items-center gap-3 text-green-600 sm:w-[calc(50%-0.5rem)] lg:w-auto"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-gray-900 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="truncate text-xs text-gray-500 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer dir="ltr" className="bg-[#0B111E] text-slate-400">
        {/* القسم العلوي */}
        <div className="max-w-[1400px] mx-auto px-6 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* العمود الأول: اللوجو ومعلومات التواصل */}
            <div className="md:col-span-2 lg:col-span-4 lg:pr-8">
              {/* Logo */}
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 bg-white px-4 py-2.5 rounded-lg"
              >
                <BsCart3 className="text-green-500 text-2xl stroke-[0.4]" />
                <span className="text-[#111827] font-bold text-xl tracking-tight">
                  FreshCart
                </span>
              </Link>

              {/* الوصف */}
              <p className="mt-6 text-sm leading-relaxed text-slate-400 max-w-md">
                FreshCart is your one-stop destination for quality products.
                From fashion to electronics, we bring you the best brands at
                competitive prices with a seamless shopping experience.
              </p>

              {/* بيانات التواصل */}
              <ul className="mt-6 space-y-3.5 text-sm">
                <li className="flex items-center gap-3">
                  <FaPhone className="text-green-500 text-sm shrink-0" />
                  <a
                    href="tel:+18001234567"
                    className="hover:text-white transition-colors"
                  >
                    +1 (800) 123-4567
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <FaEnvelope className="text-green-500 text-sm shrink-0" />
                  <a
                    href="mailto:support@freshcart.com"
                    className="hover:text-white transition-colors"
                  >
                    support@freshcart.com
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <FaLocationDot className="text-green-500 text-sm shrink-0" />
                  <span>123 Commerce Street, New York, NY 10001</span>
                </li>
              </ul>

              {/* أيقونات السوشيال ميديا */}
              <div className="mt-7 flex items-center gap-3">
                {socialLinks.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    aria-label={name}
                    className="w-10 h-10 rounded-full bg-[#161F30] hover:bg-green-500 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Icon className="text-sm" />
                  </a>
                ))}
              </div>
            </div>

            {/* الأعمدة الأربعة للروابط: Shop, Account, Support, Legal */}
            {footerLinks.map((column) => (
              <div key={column.title} className="lg:col-span-2">
                <h3 className="text-white font-bold text-base mb-5">
                  {column.title}
                </h3>
                <ul className="space-y-3.5 text-sm">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-slate-400 hover:text-white transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* الشريط السفلي */}
        <div className="border-t border-slate-800/80">
          <div className="max-w-[1400px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
            <p>© 2026 FreshCart. All rights reserved.</p>

            {/* طرق الدفع */}
            <div className="flex items-center gap-6 text-slate-400">
              {paymentMethods.map((method) => (
                <div key={method} className="flex items-center gap-2">
                  <FaCreditCard className="text-slate-500 text-sm" />
                  <span>{method}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
