"use client";

import React, { useContext, useState } from "react";
import Link from "next/link";

// استيراد الأيقونات المتطابقة مع التصميم
import {
  FiTruck,
  FiGift,
  FiPhone,
  FiMail,
  FiUser,
  FiUserPlus,
  FiSearch,
  FiHeart,
  FiChevronDown,
  FiMenu,
  FiX,
} from "react-icons/fi";

import { TbHeadsetFilled } from "react-icons/tb";
import {
  FaTruck,
  FaGift,
  FaPhone,
  FaUserPlus,
  FaCartShopping,
} from "react-icons/fa6";
import { TfiShoppingCart } from "react-icons/tfi";
import { RiCustomerService2Line } from "react-icons/ri";
import { BsCart3 } from "react-icons/bs";
import { signOut, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/Context/CartContext";

// ================= 1. مصفوفات البيانات (Array of Objects) =================

// ميزات الشريط العلوي (الجهة اليسرى)
const topFeatures = [
  { id: 1, icon: FaTruck, text: "Free Shipping on Orders 500 EGP" },
  { id: 2, icon: FaGift, text: "New Arrivals Daily" },
];

// روابط الشريط العلوي (الجهة اليمنى)
const topContacts = [
  { id: 1, icon: FaPhone, text: "+1 (800) 123-4567", href: "tel:+18001234567" },
  {
    id: 2,
    icon: FiMail,
    text: "support@freshcart.com",
    href: "mailto:support@freshcart.com",
  },
];

// روابط التنقل الرئيسية (Main Navigation Links)
const navLinks = [
  { id: 1, title: "Home", path: "/" },
  { id: 2, title: "Shop", path: "/shop" },
  {
    id: 3,
    title: "Categories",
    path: "/categories",
    hasDropdown: true,
    dropdownItems: [
      {
        id: 31,
        name: "All Categories",
        path: "/categories",
      },
      { id: 32, name: "Electronics", path: "/subcatdetails/Electronics" },
      {
        id: 33,
        name: "Women's Fashion",
        path: `/subcatdetails/${encodeURIComponent("Women's Fashion")}`,
      },
      {
        id: 34,
        name: "Men's Fashion",
        path: `/subcatdetails/${encodeURIComponent("Men's Fashion")}`,
      },
      {
        id: 35,
        name: "Beauty & Health",
        path: `/subcatdetails/${encodeURIComponent("Beauty & Health")}`,
      },
    ],
  },
  { id: 4, title: "Brands", path: "/brands" },
];

// ================= 2. المكون الأساسي (Navbar Component) =================
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { status, data } = useSession();
  const { numberOfCartItems, setnumberOfCartItems } = useContext(CartContext);

  function handleLogOut() {
    signOut({ redirect: true, callbackUrl: "/signin" });
  }

  return (
    <header className="w-full bg-white border-b border-gray-100 font-sans sticky top-0 z-50">
      {/* -------------------- Top Bar -------------------- */}
      <div className="border-b border-gray-100 text-xs text-gray-500 py-2.5 hidden lg:block bg-white">
        <div className="max-w-350 mx-auto px-6 flex items-center justify-between">
          {/* الجانب الأيسر: الشحن والمنتجات */}
          <div className="flex items-center gap-7">
            {topFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="flex items-center gap-2">
                  <Icon className="text-[#0aad0a] text-sm" />
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>

          {/* الجانب الأيمن: الاتصال والدخول */}
          <div className="flex items-center gap-6">
            {topContacts.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className="flex items-center gap-2 hover:text-[#0aad0a] transition-colors"
                >
                  <Icon className="text-gray-400 text-sm" />
                  <span>{item.text}</span>
                </a>
              );
            })}

            <span className="text-gray-200">|</span>

            {/* روابط التسجيل */}
            <div className="flex items-center gap-4 font-normal">
              {status === "unauthenticated" ? (
                <>
                  <Link
                    href="/signin"
                    className="flex items-center gap-1.5 hover:text-[#0aad0a] transition-colors cursor-pointer"
                  >
                    <FiUser className="text-sm" />
                    <span>Sign In</span>
                  </Link>
                  <Link
                    href="/signup"
                    className="flex items-center gap-1.5 hover:text-[#0aad0a] transition-colors cursor-pointer"
                  >
                    <FaUserPlus className="text-sm" />
                    <span>Sign Up</span>
                  </Link>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-1.5 hover:text-[#0aad0a] transition-colors ">
                    <FiUser className="text-sm" />
                    <span>{data?.user?.name}</span>
                  </div>
                  <button
                    onClick={() => {
                      handleLogOut();
                    }}
                    className="flex items-center gap-1.5 hover:text-[#0aad0a] transition-colors cursor-pointer"
                  >
                    <FiUser className="text-sm" />
                    <span>Sign Out</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* -------------------- Main Navbar -------------------- */}
      <div className="max-w-350 mx-auto px-4 md:px-6 py-4 flex items-center justify-between gap-4 lg:gap-8">
        {/* 1. اللوجو (Logo) */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <TfiShoppingCart className="w-8 h-8 text-[#0aad0a]" />
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            Fresh<span className="text-slate-900">Cart</span>
          </span>
        </Link>

        {/* 2. شريط البحث (Search Bar) */}
        <div className="relative flex-1 max-w-lg hidden md:block">
          <input
            type="text"
            placeholder="Search for products, brands and more..."
            className="w-full bg-[#f8f9fa] text-sm text-slate-700 pl-5 pr-12 py-2.5 rounded-full border border-gray-200 outline-none focus:border-[#0aad0a] focus:bg-white transition-all placeholder:text-gray-400"
          />
          <button
            type="button"
            aria-label="Search"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0aad0a] text-white flex items-center justify-center hover:bg-[#088a08] transition-colors"
          >
            <FiSearch className="text-sm stroke-[2.5]" />
          </button>
        </div>

        {/* 3. روابط التنقل الرئيسية (Loop عبر navLinks) */}
        <nav className="hidden lg:flex items-center">
          <ul className="flex items-center gap-7 text-[15px] font-medium text-slate-700">
            {navLinks.map((link) => (
              <li
                key={link.id}
                className="relative"
                onMouseEnter={() => link.hasDropdown && setDropdownOpen(true)}
                onMouseLeave={() => link.hasDropdown && setDropdownOpen(false)}
              >
                <Link
                  href={link.path}
                  className="flex items-center gap-1.5 hover:text-[#0aad0a] py-2 transition-colors"
                >
                  <span>{link.title}</span>
                  {link.hasDropdown && (
                    <FiChevronDown
                      className={`text-xs transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                    />
                  )}
                </Link>

                {/* Dropdown Menu لـ Categories */}
                {link.hasDropdown && dropdownOpen && (
                  <div className="absolute top-full left-0 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-2.5 animate-fadeIn">
                    {link.dropdownItems?.map((sub) => (
                      <Link
                        key={sub.id}
                        href={sub.path}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0aad0a] transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* 4. الجزء الأيمن: الدعم والأيقونات وزر الدخول */}
        <div className="flex items-center gap-5 sm:gap-6">
          {/* Support 24/7 */}
          <div className="hidden xl:flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#eaf8ea] text-[#0aad0a] flex items-center justify-center text-xl shrink-0">
              <TbHeadsetFilled />
            </div>
            <div className="flex flex-col text-xs leading-snug">
              <span className="text-gray-400">Support</span>
              <span className="font-bold text-slate-800">24/7 Help</span>
            </div>
          </div>

          {/* أيقونة المفضلة (Wishlist) */}
          <Link
            href="/wishlist"
            className="text-slate-700 hover:text-[#0aad0a] transition-colors relative"
          >
            <FiHeart className="text-[22px]" />
          </Link>

          {/* أيقونة السلة (Cart) */}
          <Link
            href="/cart"
            className="text-slate-700 hover:text-[#0aad0a] transition-colors relative"
          >
            <FaCartShopping className="text-[22px]" />
            {numberOfCartItems !== 0 && (
              <div className="size-6 bg-emerald-600 rounded-full flex justify-center items-center absolute top-[-15px] end-[-15px] text-white">
                {numberOfCartItems}
              </div>
            )}
          </Link>

          {/* زر Sign In الأساسي */}
          {status === "unauthenticated" ? (
            <>
              {" "}
              <Link
                href="/signin"
                className="md:flex md:items-center gap-2 bg-[#0aad0a] hover:bg-[#088a08] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-sm hidden cursor-pointer"
              >
                <FiUser className="text-base" />
                <span>Sign In</span>
              </Link>
            </>
          ) : (
            <>
              {" "}
              <button
                onClick={() => {
                  handleLogOut();
                }}
                className="md:flex md:items-center gap-2 bg-[#0aad0a] hover:bg-[#088a08] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-sm hidden cursor-pointer"
              >
                <FiUser className="text-base" />
                <span>Sign Out</span>
              </button>
            </>
          )}
          {/* زر فتح القائمة للشاشات الصغيرة */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-gray-600 hover:text-black focus:outline-none cursor-pointer "
          >
            {mobileMenuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>
      </div>

      {/* -------------------- Mobile Drawer / Menu -------------------- */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-4 shadow-lg">
          {/* شريط البحث للموبايل */}
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-[#f8f9fa] text-sm text-slate-700 pl-4 pr-10 py-2.5 rounded-full border border-gray-200 outline-none focus:border-[#0aad0a]"
            />
            <button className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#0aad0a] text-white flex items-center justify-center">
              <FiSearch className="text-xs" />
            </button>
          </div>

          {/* الروابط من المصفوفة */}
          <ul className="flex flex-col gap-2 pt-2 text-[15px] font-medium text-slate-700">
            {navLinks.map((link) => (
              <li key={link.id} className="border-b border-gray-50 pb-2">
                <Link
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-1 hover:text-[#0aad0a]"
                >
                  <span>{link.title}</span>
                  {link.hasDropdown && <FiChevronDown className="text-xs" />}
                </Link>
              </li>
            ))}
          </ul>

          {/* الدعم الفني في الموبايل */}
          <div className="flex items-center gap-3 pt-2 text-xs border-t border-gray-100">
            <div className="w-9 h-9 rounded-full bg-[#eaf8ea] text-[#0aad0a] flex items-center justify-center text-lg">
              <TbHeadsetFilled />
            </div>
            <div>
              <p className="text-gray-400">Support 24/7 Help</p>
              <p className="font-bold text-slate-800">+1 (800) 123-4567</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
