"use server";

import { checkOutSchemaType } from "@/schemas/checkout.schema";
import { getMyToken } from "@/utilites";

export async function onlinePayment(
  cartId: string,
  url: string = process.env.NEXTAUTH_URL!,
  formValues: checkOutSchemaType,
) {
  const token = await getMyToken();
  if (!token) {
    throw new Error("please sigin first");
  }

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`,
    {
      method: "POST",
      body: JSON.stringify({ shippingAddress: formValues }),
      headers: { "content-type": "application/json", token: token as string },
    },
  );

  const data = await res.json()
  return data
}
