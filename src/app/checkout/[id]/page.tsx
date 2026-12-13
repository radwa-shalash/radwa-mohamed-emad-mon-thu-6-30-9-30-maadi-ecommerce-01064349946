// app/login/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FaTruck,
  FaShieldAlt,
  FaClock,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaFacebook,
  FaUsers,
  FaStar,
} from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { toast } from "@/components/ui/toast";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { useParams, useRouter } from "next/navigation";
import { signInSchema, signInSchemaType } from "@/schemas/auth.schema";
import { userSignIn } from "@/actions/auth.action";
import img from "../../../assets/images/loginImg.png";
import { signIn } from "next-auth/react";
import { checkOutSchema, checkOutSchemaType } from "@/schemas/checkout.schema";
import { onlinePayment } from "@/actions/checkout.action";

export default function CheckOutPage() {
  const { id }: { id: string } = useParams();

  const form = useForm<checkOutSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },

    mode: "onChange",
    resolver: zodResolver(checkOutSchema),
  });

  const { handleSubmit, control, reset } = form;

  async function handleSignIn(data: checkOutSchemaType) {
    const res = await onlinePayment(id, "", data);
    if (res.status === "success") {
      window.location.href = res.session.url;
    }

    reset();
  }

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-16 px-4 py-16 lg:grid-cols-2">
      {/* ================= Left: Hero ================= */}
      <div className="mx-auto w-full max-w-xl text-center">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <Image
            src={`${img.src}`}
            alt="Fresh groceries in a shopping cart"
            width={616}
            height={380}
            priority
            className="h-auto w-full object-contain"
          />
        </div>

        <h2 className="mt-8 text-3xl leading-tight font-bold">
          FreshCart - Your One-Stop Shop for Fresh Products
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          Join thousands of happy customers who trust FreshCart for their daily
          grocery needs
        </p>

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600">
          <li className="flex items-center gap-2">
            <FaTruck className="text-green-600" /> Free Delivery
          </li>
          <li className="flex items-center gap-2">
            <FaShieldAlt className="text-green-600" /> Secure Payment
          </li>
          <li className="flex items-center gap-2">
            <FaClock className="text-green-600" /> 24/7 Support
          </li>
        </ul>
      </div>

      {/* ================= Right: checkout Card ================= */}
      <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-8 shadow-xl sm:p-10">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold">
            <span className="text-green-600">Fresh</span>Cart
          </h2>

          <p className="mt-2 text-gray-600">
            Check Out to continue your fresh shopping experience
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(handleSignIn)}
          className="space-y-5"
          noValidate
        >
          {/* Email */}
          <Controller
            name="details"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-1.5">
                <FieldLabel
                  htmlFor={field.name}
                  className="text-sm font-medium text-gray-700"
                >
                  Details
                </FieldLabel>

                <div className="relative">
                  <Input
                    {...field}
                    id={field.name}
                    type="text"
                    placeholder="Enter your details"
                    aria-invalid={fieldState.invalid}
                    className={cn(
                      "h-12 pl-11 border-gray-200 focus-visible:ring-emerald-600",
                      fieldState.invalid &&
                        "border-red-500 focus-visible:ring-red-500",
                    )}
                  />
                </div>

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {/* Phone */}
          <Controller
            name="phone"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-1.5">
                <FieldLabel
                  htmlFor={field.name}
                  className="text-sm font-medium text-gray-700"
                >
                  Phone
                </FieldLabel>

                <div className="relative">
                  <Input
                    {...field}
                    id={field.name}
                    type="tel"
                    placeholder="Enter your Phone"
                    aria-invalid={fieldState.invalid}
                    className={cn(
                      "h-12 pl-11 border-gray-200 focus-visible:ring-emerald-600",
                      fieldState.invalid &&
                        "border-red-500 focus-visible:ring-red-500",
                    )}
                  />
                </div>

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {/* City */}
          <Controller
            name="city"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-1.5">
                <FieldLabel
                  htmlFor={field.name}
                  className="text-sm font-medium text-gray-700"
                >
                  City
                </FieldLabel>

                <div className="relative">
                  <Input
                    {...field}
                    id={field.name}
                    type="text"
                    placeholder="Enter your details"
                    aria-invalid={fieldState.invalid}
                    className={cn(
                      "h-12 pl-11 border-gray-200 focus-visible:ring-emerald-600",
                      fieldState.invalid &&
                        "border-red-500 focus-visible:ring-red-500",
                    )}
                  />
                </div>

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {/* Submit */}
          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="h-12 w-full bg-green-600 text-base font-semibold hover:bg-green-700"
          >
            {form.formState.isSubmitting
              ? "CheckingOut..."
              : "CheckOut Online Payment"}
          </Button>
        </form>

        {/* Trust badges */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <FaLock /> SSL Secured
          </span>
          <span className="flex items-center gap-1.5">
            <FaUsers /> 50K+ Users
          </span>
          <span className="flex items-center gap-1.5">
            <FaStar /> 4.9 Rating
          </span>
        </div>
      </div>
    </section>
  );
}
