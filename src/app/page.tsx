import FeaturedProducts from "./_components/FeaturedProducts/FeaturedProducts";
import Slider from "./_components/Slider/Slider";
import img1 from "../assets/images/img1.png";
import img2 from "../assets/images/img2.png";
import img3 from "../assets/images/img3.png";
import {
  FaTruck,
  FaShieldAlt,
  FaUndoAlt,
  FaHeadset,
  FaFire,
  FaStar,
  FaArrowRight,
} from "react-icons/fa";
import { lazy, Suspense } from "react";

import { Bars } from "react-loader-spinner";
import NewsLetter from "./_components/NewLetter/NewsLetter";
const LazyHomeCateogries = lazy(() => {
  return import("./_components/HomeCateogries/HomeCateogries");
});

const features = [
  {
    id: 1,
    title: "Free Shipping",
    description: "On orders over 500 EGP",
    icon: FaTruck,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
  },
  {
    id: 2,
    title: "Secure Payment",
    description: "100% secure transactions",
    icon: FaShieldAlt,
    iconColor: "text-emerald-500",
    iconBg: "bg-emerald-50",
  },
  {
    id: 3,
    title: "Easy Returns",
    description: "14-day return policy",
    icon: FaUndoAlt,
    iconColor: "text-orange-500",
    iconBg: "bg-orange-50",
  },
  {
    id: 4,
    title: "24/7 Support",
    description: "Dedicated support team",
    icon: FaHeadset,
    iconColor: "text-purple-500",
    iconBg: "bg-purple-50",
  },
];

const promos = [
  {
    id: 1,
    badge: "Deal of the Day",
    badgeIcon: FaFire,
    title: "Fresh Organic Fruits",
    description: "Get up to 40% off on selected organic fruits",
    discount: "40% OFF",
    code: "ORGANIC40",
    buttonText: "Shop Now",
    gradient: "from-[#00BC7D] to-[#007A55]",
    accentText: "text-emerald-700",
  },
  {
    id: 2,
    badge: "New Arrivals",
    badgeIcon: FaStar,
    title: "Exotic Vegetables",
    description: "Discover our latest collection of premium vegetables",
    discount: "25% OFF",
    code: "FRESH25",
    buttonText: "Explore Now",
    gradient: "from-[#FF8904] to-[#FF2056]",
    accentText: "text-orange-600",
  },
];

export default function Home() {
  return (
    <>
      <Slider listOfImages={[img1.src, img2.src, img3.src]} />
      {/* -------------------------------------------------------------------------------------------------------------------------------------- */}
      <section className="bg-gray-50 py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 lg:max-w-[1408px]">
          <div className="flex flex-wrap gap-4 lg:gap-6">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex w-full items-center gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-1.125rem)]"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${item.iconBg}`}
                  >
                    <Icon className={`h-5 w-5 ${item.iconColor}`} />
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
      {/* --------------------------------------------------------------------------------------------------------------------------------------- */}
       <h1 className="w-[90%] mx-auto font-bold text-[30px] mt-2 border-s-8  border-s-[#007A55] px-2 ">
        Shop By <span className="text-[#009966]">Category</span>
      </h1>
     
      <Suspense
        fallback={
          <div className="flex justify-center items-center">
            <Bars
              height="80"
              width="80"
              color="#4fa94d"
              ariaLabel="bars-loading"
              wrapperStyle={{}}
              wrapperClass=""
              visible={true}
            />
          </div>
        }
      >
        <LazyHomeCateogries />
      </Suspense>

      {/* ---------------------------------------------------------------------------------------------------------------------------------- */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row lg:px-8 lg:max-w-[1408px]">
          {promos.map((promo) => {
            const BadgeIcon = promo.badgeIcon;
            return (
              <div
                key={promo.id}
                className={`relative flex flex-1 flex-col overflow-hidden rounded-2xl bg-gradient-to-br ${promo.gradient} p-6 text-white shadow-lg sm:p-8`}
              >
                <div className="pointer-events-none absolute -right-25 -top-25 h-36 w-36 rounded-full bg-white/10 sm:h-44 sm:w-44" />
                <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-white/10" />

                <span className="relative inline-flex w-fit items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                  <BadgeIcon className="h-3 w-3" />
                  {promo.badge}
                </span>

                <h2 className="relative mt-4 text-2xl font-bold sm:text-3xl">
                  {promo.title}
                </h2>
                <p className="relative mt-2 text-sm text-white/90 sm:text-base">
                  {promo.description}
                </p>

                <div className="relative mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="text-3xl font-bold sm:text-4xl">
                    {promo.discount}
                  </span>
                  <span className="text-sm text-white/80">
                    Use code:{" "}
                    <strong className="font-bold text-white">
                      {promo.code}
                    </strong>
                  </span>
                </div>

                <div className="relative mt-6">
                  <button
                    className={`inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold ${promo.accentText} shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}
                  >
                    {promo.buttonText}
                    <FaArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      {/* ---------------------------------------------------------------------------------------------------------------------------------- */}
     
     <h1 className="w-[90%] mx-auto font-bold text-[30px] mt-2 border-s-8 border-s-[#007A55] px-2 ">
        Featured <span className="text-[#009966]">Products</span>{" "}
      </h1>
     
      <FeaturedProducts />
      {/* ----------------------------------------------------------------------------------------------------------------------------------- */}
      <NewsLetter />
    </>
  );
}
