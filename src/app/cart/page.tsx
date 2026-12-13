"use client";
import {
  getLoggedUserCart,
  removeAllCartProduct,
  removeProductFromCart,
  updateProductQuantity,
} from "@/actions/cart.action";
import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";

import EmptyData from "../_components/EmptyData/EmptyData";
import {
  FaArrowLeft,
  FaBagShopping,
  FaCartShopping,
  FaLock,
  FaMinus,
  FaPlus,
  FaRegTrashCan,
  FaSalesforce,
  FaShieldHalved,
  FaSpinner,
  FaTag,
  FaTruck,
} from "react-icons/fa6";
import { toast } from "@/components/ui/toast";
import { CircularProgress } from "react-loader-spinner";
import { cartData } from "./../../api/types/cart.type";
import { CartContext } from "@/Context/CartContext";

export default function CartPage() {
  const [productDetails, setproductDetails] = useState<null | cartData>(null);
  const [cartItemsNo, setcartItemsNo] = useState(0);
  const [disabledUpdate, setdisabledUpdate] = useState(false);
  const [updateLoading, setupdateLoading] = useState(false);
  const [currentId, setcurrentId] = useState<string | null>(null);
  const [disabledRemove, setdisabledRemove] = useState(false);
  const [disabledRemoveAll, setdisabledRemoveAll] = useState(false);
  const [cartId, setcartId] = useState("");

  const { numberOfCartItems, setnumberOfCartItems } = useContext(CartContext);

  async function removeAllProduct() {
    setdisabledRemoveAll(true);
    const res = await removeAllCartProduct();
    if (res.status === "success") {
      toast.add({
        type: "success",
        description: res.message,
      });

      setproductDetails(res.data);
      setcartItemsNo(res.numOfCartItems);
      setdisabledRemoveAll(false);
      setnumberOfCartItems(0);
    } else {
      toast.add({
        type: "error",
        description: res.message,
      });
      setdisabledRemoveAll(false);
    }
  }

  async function removeProduct(productId: string, count: number) {
    setdisabledRemove(true);

    const res = await removeProductFromCart(productId);
    if (res.status === "success") {
      toast.add({
        type: "success",
        description: res.message,
      });

      setproductDetails(res.data);
      setcartItemsNo(res.numOfCartItems);

      setdisabledRemove(false);
      setnumberOfCartItems(numberOfCartItems - count);
    } else {
      toast.add({
        type: "error",
        description: res.message,
      });
      setdisabledRemove(false);
    }
  }

  async function updateProduct(
    productId: string,
    newCount: number,
    sign: string,
  ) {
    setdisabledUpdate(true);
    setupdateLoading(true);
    setcurrentId(productId);

    const res = await updateProductQuantity(productId, newCount);
    if (res.status === "success") {
      toast.add({
        type: "success",
        description: res.message,
      });

      setproductDetails(res.data);
      setcartItemsNo(res.numOfCartItems);

      setdisabledUpdate(false);
      setupdateLoading(false);
      if (sign === "+") {
        setnumberOfCartItems(numberOfCartItems + 1);
      } else {
        setnumberOfCartItems(numberOfCartItems - 1);
      }
    } else {
      toast.add({
        type: "error",
        description: res.message,
      });
      setdisabledUpdate(false);
      setupdateLoading(false);
    }
  }

  async function getUserCart() {
    const res = await getLoggedUserCart();

    if (res.status === "success") {
      setproductDetails(res.data);
      setcartId(res.cartId);
      setcartItemsNo(res.numOfCartItems);
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  const subtotal = productDetails?.totalCartPrice;

  if (!productDetails) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <CircularProgress
          height="100"
          width="100"
          color="#4fa94d"
          ariaLabel="circular-progress-loading"
          wrapperStyle={{}}
          wrapperClass="wrapper-class"
          visible={true}
          strokeWidth={2}
          animationDuration={1}
        />
      </div>
    );
  }

  return (
    <>
      {productDetails?.products.length > 0 ? (
        <>
          {" "}
          <section className="min-h-screen bg-slate-50 text-slate-900">
            <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
              {/* ================= Breadcrumb ================= */}
              <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
                <ol className="flex items-center gap-2">
                  <li>
                    <Link href="/" className="hover:text-green-600">
                      Home
                    </Link>
                  </li>
                  <li>/</li>
                  <li
                    className="font-medium text-slate-900"
                    aria-current="page"
                  >
                    Shopping Cart
                  </li>
                </ol>
              </nav>

              {/* ================= Title ================= */}
              <header className="mt-4 flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white sm:h-14 sm:w-14">
                  <FaCartShopping className="h-6 w-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold sm:text-3xl">
                    Shopping Cart
                  </h1>
                  <p className="text-sm text-slate-500 sm:text-base">
                    You have
                    <span className="font-semibold text-green-600">
                      {cartItemsNo} items
                    </span>
                    in your cart
                  </p>
                </div>
              </header>

              {/* ================= Content ================= */}
              <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8 xl:gap-10">
                {/* ---------- Items ---------- */}
                <div className="space-y-4">
                  {productDetails?.products.map((product) => (
                    <div
                      key={product.product.id}
                      className="rounded-2xl bg-white p-4 shadow-sm sm:p-5"
                    >
                      <div className="flex gap-4">
                        {/* Image + stock */}
                        <div className="flex shrink-0 flex-col items-center gap-2">
                          <div className="relative h-24 w-24 overflow-hidden rounded-xl border bg-white sm:h-36 sm:w-36">
                            <Image
                              src={product.product.imageCover}
                              alt={product.product.title}
                              fill
                              sizes="(min-width: 640px) 144px, 96px"
                              className="object-contain p-2"
                            />
                          </div>

                          {product.product.quantity > 0 ? (
                            <span className="rounded-full bg-green-500 px-2 py-0.5 text-[10px] font-medium text-white sm:text-xs self-end">
                              ✓ In Stock
                            </span>
                          ) : (
                            <span className="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-medium text-white sm:text-xs self-end">
                              Out of Stock
                            </span>
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex min-w-0 flex-1 flex-col gap-3">
                          <div className="min-w-0">
                            <h3 className="font-semibold leading-snug sm:text-lg">
                              {product.product.title}
                            </h3>

                            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:text-sm">
                              <span className="rounded-full bg-green-50 px-2.5 py-0.5 font-normal text-green-700">
                                {product.product.category.name}
                              </span>
                              <span>•</span>
                              <span>SKU: {}</span>
                            </div>

                            <p className="mt-2 font-bold text-green-600 sm:text-lg">
                              {product.price} EGP
                              <span className="text-xs font-normal text-slate-500">
                                per unit
                              </span>
                            </p>
                          </div>

                          {/* Bottom row: qty + total + remove */}
                          <div className="mt-auto flex flex-wrap items-end justify-between gap-3">
                            {/* Quantity */}
                            <div className="inline-flex items-center rounded-lg border bg-white p-1">
                              <button
                                disabled={disabledUpdate}
                                onClick={() => {
                                  updateProduct(
                                    product.product.id,
                                    product.count - 1,
                                    "-",
                                  );
                                }}
                                type="button"
                                aria-label="Decrease quantity"
                                className="disabled:cursor-not-allowed flex h-8 w-8 items-center justify-center rounded-md text-slate-600 transition hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                              >
                                <FaMinus className="h-3 w-3" />
                              </button>
                              <span className="w-10 text-center font-semibold tabular-nums">
                                {updateLoading &&
                                currentId === product.product.id ? (
                                  <FaSpinner className="animate-spin" />
                                ) : (
                                  product.count
                                )}
                              </span>
                              <button
                                disabled={disabledUpdate}
                                onClick={() => {
                                  updateProduct(
                                    product.product.id,
                                    product.count + 1,
                                    "+",
                                  );
                                }}
                                type="button"
                                aria-label="Increase quantity"
                                className="disabled:cursor-not-allowed flex h-8 w-8 items-center justify-center rounded-md bg-green-600 text-white transition hover:bg-green-700 disabled:opacity-40 cursor-pointer"
                              >
                                <FaPlus className="h-3 w-3" />
                              </button>
                            </div>

                            {/* Total + remove */}
                            <div className="flex items-center gap-4">
                              <div className="text-right">
                                <p className="text-xs text-slate-500">Total</p>
                                <p className="text-lg font-bold">
                                  {product.price * product.count}
                                  <span className="text-xs font-normal text-slate-500">
                                    EGP
                                  </span>
                                </p>
                              </div>

                              <button
                                disabled={disabledRemove}
                                onClick={() => {
                                  removeProduct(
                                    product.product.id,
                                    product.count,
                                  );
                                }}
                                type="button"
                                aria-label="Remove item"
                                className="disabled:cursor-not-allowed flex h-9 w-9 items-center justify-center rounded-md bg-red-50 text-red-500 transition hover:bg-red-100 hover:text-red-600 cursor-pointer"
                              >
                                <FaRegTrashCan className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Footer actions */}
                  <div className="flex items-center justify-between border-t pt-4">
                    <Link
                      href="/shop"
                      className="flex items-center text-sm font-medium text-green-600 hover:underline"
                    >
                      <FaArrowLeft className="mr-2 h-3.5 w-3.5" />
                      Continue Shopping
                    </Link>

                    <button
                      disabled={disabledRemoveAll}
                      onClick={() => {
                        removeAllProduct();
                      }}
                      type="button"
                      className=" disabled:cursor-not-allowed cursor-pointer flex items-center rounded-md px-2 py-1.5 text-sm text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <FaRegTrashCan className="mr-2 h-3.5 w-3.5" />
                      Clear all items
                    </button>
                  </div>
                </div>

                {/* ---------- Order Summary ---------- */}
                <aside className="w-full lg:sticky lg:top-6 lg:self-start">
                  <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                    {/* Header */}
                    <div className="bg-green-600 p-5 text-white">
                      <div className="flex items-center gap-2 text-lg font-semibold">
                        <FaBagShopping /> Order Summary
                      </div>
                      <p className="mt-1 text-sm text-green-100">
                        {cartItemsNo} items in your cart
                      </p>
                    </div>

                    <div className="space-y-5 p-5">
                      {/* Free shipping notice */}
                      <div className="flex items-center gap-3 rounded-xl bg-green-50 p-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                          <FaTruck />
                        </div>
                        <div>
                          <p className="font-semibold text-green-700">
                            Free Shipping!
                          </p>
                          <p className="text-sm text-green-700/80">
                            You qualify for free delivery
                          </p>
                        </div>
                      </div>

                      {/* Totals */}
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-600">Subtotal</span>
                          <span className="font-semibold">{subtotal} EGP</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-600">Shipping</span>
                          <span className="font-semibold text-green-600">
                            FREE
                          </span>
                        </div>
                      </div>

                      <div className="h-px bg-slate-200" />

                      <div className="flex items-baseline justify-between">
                        <span className="font-semibold">Total</span>
                        <span className="text-2xl font-bold">
                          {subtotal}
                          <span className="text-sm font-normal text-slate-500">
                            EGP
                          </span>
                        </span>
                      </div>

                      {/* Actions */}
                      <button
                        type="button"
                        className="flex h-12 w-full items-center justify-center rounded-md border border-dashed border-slate-300 bg-white text-sm font-medium transition hover:bg-slate-50"
                      >
                        <FaTag className="mr-2" /> Apply Promo Code
                      </button>

                      <button
                        type="button"
                        className="flex h-12 w-full items-center justify-center rounded-md bg-green-600 text-base font-medium text-white shadow-sm transition hover:bg-green-700"
                      >
                        <Link href={`/checkout/${cartId}`} className="flex items-center">
                         
                          <FaLock className="mr-2" /> Secure Checkout
                        </Link>
                      </button>

                      <div className="flex items-center justify-center gap-4 text-xs text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <FaShieldHalved className="text-green-600" /> Secure
                          Payment
                        </span>
                        <span className="h-4 w-px bg-slate-200" />
                        <span className="flex items-center gap-1.5">
                          <FaTruck className="text-blue-600" /> Fast Delivery
                        </span>
                      </div>

                      <div className="text-center">
                        <Link
                          href="/shop"
                          className="text-sm font-medium text-green-600 hover:underline"
                        >
                          ← Continue Shopping
                        </Link>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <EmptyData />
        </>
      )}
    </>
  );
}
