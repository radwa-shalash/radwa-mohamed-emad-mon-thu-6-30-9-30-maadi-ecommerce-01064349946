"use server";

import { getMyToken } from "@/utilites";
import { json } from "zod";

export async function addToCart(productId: string) {
try{
  const token = await getMyToken();

  if (!token) {
    throw new Error("please signin first");
  }
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "POST",
    body: JSON.stringify({ productId: productId }),
    headers: {
      "content-type": "application/json",
      token: token as string,
    },
  });
  const data = await res.json();
  return data;
}catch(err){
return err
}
}
// ---------------------------------------------------------------------------------------------------------
export async function getLoggedUserCart() {
  const token = await getMyToken();

  if (!token) {
    throw new Error("please signin first");
  }
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "GET",
    headers: {
      token: token as string,
    },
  });
  const data = await res.json();
  return data;
}
// ----------------------------------------------------------------------------------------------------------
export async function updateProductQuantity(productId: string , count :number) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("please signin first");
  }
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`, {
    method: "PUT",
    body: JSON.stringify({ count: count }),
    headers: {
      "content-type": "application/json",
      token: token as string,
    },
  });
  const data = await res.json();
  return data;
}
// -----------------------------------------------------------------------------------------------------------------
export async function removeProductFromCart(productId: string ) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("please signin first");
  }
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`, {
    method: "DELETE",

    headers: {

      token: token as string,
    },
  });
  const data = await res.json();
  return data;
}
// --------------------------------------------------------------------------------------------------------------------
export async function removeAllCartProduct( ) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("please signin first");
  }
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "DELETE",

    headers: {

      token: token as string,
    },
  });
  const data = await res.json();
  return data;
}