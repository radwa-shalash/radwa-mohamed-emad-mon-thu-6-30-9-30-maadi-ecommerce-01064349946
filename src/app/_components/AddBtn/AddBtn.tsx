"use client";
import { addToCart } from "@/actions/cart.action";
import { toast } from "@/components/ui/toast";
import { CartContext } from "@/Context/CartContext";
import React, { useContext } from "react";

export default function AddBtn({
  classes,
  word,
  id,
}: {
  classes: string;
  word: string;
  id: string;
}) {
  const { numberOfCartItems, setnumberOfCartItems } = useContext(CartContext);
  async function addProduct() {
    const res = await addToCart(id);

    if (res.status === "success") {
      toast.add({
        type: "success",
        description: res.message,
      });

      setnumberOfCartItems(numberOfCartItems + 1);
    } else {
      toast.add({
        type: "error",
        description: res.message,
      });
    }
  }

  return (
    <>
      <button
        onClick={(e) => {
          e.preventDefault();
          addProduct();
        }}
        className={classes}
      >
        {word}
      </button>
    </>
  );
}
