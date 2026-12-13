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
import { useRouter } from "next/navigation";
import { signInSchema, signInSchemaType } from "@/schemas/auth.schema";
import { userSignIn } from "@/actions/auth.action";
import img from "../../../assets/images/loginImg.png";
import { signIn } from "next-auth/react";

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(false);

  const router = useRouter();

  const form = useForm<signInSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },

    mode: "onChange",
    resolver: zodResolver(signInSchema),
  });

  const { handleSubmit, control, reset } = form;

  async function handleSignIn(data: signInSchemaType) {
    // const res = await userSignIn(data);

    const response = await signIn("credentials" , {...data , redirect:false , callbackUrl:"/"})

    if (response?.ok) {
      toast.add({
        type: "success",
        description: "successful login",
      });

      setTimeout(() => {
        router.push("/");
      }, 2000);
    } else {
      toast.add({
        type: "error",
        description: response?.error,
      });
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

      {/* ================= Right: Login Card ================= */}
      <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-8 shadow-xl sm:p-10">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold">
            <span className="text-green-600">Fresh</span>Cart
          </h2>
          <h1 className="mt-4 text-2xl font-bold">Welcome Back!</h1>
          <p className="mt-2 text-gray-600">
            Sign in to continue your fresh shopping experience
          </p>
        </div>

        {/* Social Buttons */}
        <div className="mt-8 space-y-3">
          <Button
            type="button"
            variant="outline"
            className="h-12 w-full gap-3 text-base font-medium"
          >
            <FaGoogle className="text-red-500" /> Continue with Google
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-12 w-full gap-3 text-base font-medium"
          >
            <FaFacebook className="text-blue-600" /> Continue with Facebook
          </Button>
        </div>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white px-3 text-xs tracking-wider text-gray-500 uppercase">
              Or continue with email
            </span>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(handleSignIn)}
          className="space-y-5"
          noValidate
        >
          {/* Email */}
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-1.5">
                <FieldLabel
                  htmlFor={field.name}
                  className="text-sm font-medium text-gray-700"
                >
                  Email Address
                </FieldLabel>

                <div className="relative">
                  <FaEnvelope className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    {...field}
                    id={field.name}
                    type="email"
                    placeholder="Enter your email"
                    aria-invalid={fieldState.invalid}
                    autoComplete="email"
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

          {/* Password */}
          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-1.5">
                <div className="flex items-center justify-between">
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-medium text-gray-700"
                  >
                    Password
                  </FieldLabel>
                  <Link
                    href="/forgot-password"
                    className="text-sm font-medium text-green-600 hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <div className="relative">
                  <FaLock className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    {...field}
                    id={field.name}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    aria-invalid={fieldState.invalid}
                    autoComplete="current-password"
                    className={cn(
                      "h-12 pl-11 pr-11 border-gray-200 focus-visible:ring-emerald-600",
                      fieldState.invalid &&
                        "border-red-500 focus-visible:ring-red-500",
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {/* Keep me signed in (UI only) */}
          <div className="flex items-center gap-2">
            <Checkbox
              id="keep-signed-in"
              checked={keepSignedIn}
              onCheckedChange={(checked) => setKeepSignedIn(checked === true)}
            />
            <Label
              htmlFor="keep-signed-in"
              className="cursor-pointer font-normal"
            >
              Keep me signed in
            </Label>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="h-12 w-full bg-green-600 text-base font-semibold hover:bg-green-700"
          >
            {form.formState.isSubmitting ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        {/* Create account */}
        <div className="mt-8 border-t pt-6 text-center text-sm text-gray-600">
          New to FreshCart?
          <Link
            href="/signup"
            className="font-semibold text-green-600 hover:underline"
          >
            Create an account
          </Link>
        </div>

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
