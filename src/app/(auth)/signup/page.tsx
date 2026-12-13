"use client";
import { useState } from "react";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FaStar,
  FaTruck,
  FaShieldAlt,
  FaFacebook,
  FaUserPlus,
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldContent,
} from "@/components/ui/field";

import profile from "../../../assets/images/profile.png";
import Image from "next/image";
import { registerSchema, registerSchemaType } from "@/schemas/auth.schema";
import { userRegister } from "@/actions/auth.action";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";

const features = [
  {
    id: 1,
    title: "Premium Quality",
    description: "Premium quality products sourced from trusted suppliers.",
    icon: FaStar,
  },
  {
    id: 2,
    title: "Fast Delivery",
    description: "Same-day delivery available in most areas.",
    icon: FaTruck,
  },
  {
    id: 3,
    title: "Secure Shopping",
    description: "Your data and payments are completely secure.",
    icon: FaShieldAlt,
  },
];

const testimonial = {
  name: "Sarah Johnson",
  initials: "SJ",
  img: profile.src,
  rating: 5,
  text: "FreshCart has transformed my shopping experience. The quality of the products is outstanding and the delivery is always on time. Highly recommend!",
};

export default function RegisterPage() {
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsError, setTermsError] = useState("");

  const router = useRouter();

  const form = useForm<registerSchemaType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },

    mode: "onChange",
    resolver: zodResolver(registerSchema),
  });

  const { handleSubmit, control, reset } = form;

  async function handleRegister(data: registerSchemaType) {
    if (!termsAccepted) {
      setTermsError("You must accept the terms to continue");
      return;
    }

    setTermsError("");

    const res = await userRegister(data);


    if (res?.ok) {
      toast.add({
        type: "success",
        description: res.message,
      });

      setTimeout(() => {
        router.push("/signin");
      }, 3000);
    } else {
      toast.add({
        type: "error",
        description: res?.message,
      });
    }

    reset();
    setTermsAccepted(false);
  }

  return (
    <section className="min-h-screen bg-white px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
        {/* left side of the page*/}
        <div className="flex w-full flex-col lg:max-w-md">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Welcome to <span className="text-green-600">FreshCart</span>
          </h1>
          <p className="mt-3 text-sm text-gray-600 sm:text-base">
            Join thousands of happy customers who enjoy fresh groceries
            delivered right to their doorstep.
          </p>

          <div className="mt-8 flex flex-col gap-6">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-xl border border-gray-100 bg-gray-50 p-5">
            <div className="flex items-center gap-3">
              <Image
                src={`${testimonial.img}`}
                alt={`${testimonial.img}`}
                width={48}
                height={48}
              ></Image>
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  {testimonial.name}
                </p>
                <div className="flex text-yellow-400">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <FaStar key={i} className="h-3 w-3" />
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm italic leading-relaxed text-gray-600">
              &quot;{testimonial.text}&quot;
            </p>
          </div>
        </div>

        {/* right side of the page */}
        <div className="w-full rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8 lg:max-w-md">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Create Your Account
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Start your fresh journey with us today
            </p>
          </div>

          {/* social media btns */}
          <div className="mt-6 flex flex-row gap-3 ">
            <Button
              type="button"
              variant="outline"
              className="h-11 flex-1 gap-2"
            >
              <FcGoogle className="h-5 w-5" />
              Google
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-11 flex-1 gap-2"
            >
              <FaFacebook className="h-5 w-5 text-blue-600" />
              Facebook
            </Button>
          </div>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-400">or</span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          {/* register form */}
          <form
            onSubmit={handleSubmit(handleRegister)}
            className="flex flex-col gap-4"
          >
            {/* Name */}
            <Controller
              name="name"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-medium text-gray-700"
                  >
                    Name <span className="text-black-100">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="text"
                    placeholder="Ali"
                    aria-invalid={fieldState.invalid}
                    autoComplete="name"
                    className="h-11"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

           
           
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-medium text-gray-700"
                  >
                    Email <span className="text-black-100">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="email"
                    placeholder="ali@example.com"
                    aria-invalid={fieldState.invalid}
                    autoComplete="email"
                    className="h-11"
                  />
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
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-medium text-gray-700"
                  >
                    Password <span className="text-black-100">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="password"
                    placeholder="create a strong password"
                    aria-invalid={fieldState.invalid}
                    autoComplete="new-password"
                    className="h-11"
                  />

                  <FieldDescription>
                    Must be at least 8 characters with numbers and symbols
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* rePassword */}
            <Controller
              name="rePassword"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-medium text-gray-700"
                  >
                    Confirm Password <span className="text-black-100">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="password"
                    placeholder="confirm your password"
                    aria-invalid={fieldState.invalid}
                    autoComplete="new-password"
                    className="h-11"
                  />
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
                    Phone Number <span className="text-black-100">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="tel"
                    placeholder="+1 234 567 8900"
                    aria-invalid={fieldState.invalid}
                    autoComplete="tel"
                    className="h-11"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Terms */}
            <Field
              orientation="horizontal"
              data-invalid={!!termsError}
              className="items-start"
            >
              <Checkbox
                id="terms"
                checked={termsAccepted}
                onCheckedChange={(checked) => {
                  const isChecked = checked === true;
                  setTermsAccepted(isChecked);
                  if (isChecked) setTermsError("");
                }}
                aria-invalid={!!termsError}
                className="mt-0.5"
              />
              <FieldContent>
                <FieldLabel
                  htmlFor="terms"
                  className="text-sm font-normal leading-snug text-gray-600"
                >
                  I agree to the
                  <Link
                    href="/terms"
                    className="font-medium text-green-600 hover:underline"
                  >
                    Terms of Service
                  </Link>
                  and
                  <Link
                    href="/privacy"
                    className="font-medium text-green-600 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  <span className="text-black-100"> *</span>
                </FieldLabel>
                {termsError && (
                  <FieldError errors={[{ message: termsError }]} />
                )}
              </FieldContent>
            </Field>

            {/* Submit */}
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="mt-2 h-11 w-full gap-2 bg-green-600 text-white hover:bg-green-700"
            >
              <FaUserPlus className="h-4 w-4" />
              {form.formState.isSubmitting
                ? "Creating account..."
                : "Create My Account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              href="/signin"
              className="font-semibold text-green-600 hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
