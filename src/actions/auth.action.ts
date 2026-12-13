"use server";
import { signInSchemaType, registerSchemaType } from "@/schemas/auth.schema";
import { cookies } from "next/headers";

export async function userRegister(data: registerSchemaType) {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/auth/signup`,
      {
        method: "post",
        body: JSON.stringify(data),
        headers: { "content-type": "application/json" },
      },
    );
    const result = await res.json();
    return {
      ok: res.ok,
      message: result.message,
    };
  } catch (err) {}
}

export async function userSignIn(data: signInSchemaType) {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/auth/signin`,
      {
        method: "post",
        body: JSON.stringify(data),
        headers: { "content-type": "application/json" },
      },
    );
    const result = await res.json();

    if (res.ok) {
      const cookie = await cookies();
      cookie.set("userToken", result.token, {
        httpOnly: true,
      });
    }
    return {
      ok: res.ok,
      message: result.message,
    };
  } catch (err) {}
}
