import { ProductType } from "@/api/types/product.type";
import { Underdog } from "next/font/google";
import React from "react";
import Image from "next/image";
import { FaRegStar, FaStar } from "react-icons/fa6";
import { getSingleProduct } from "@/api/services/routmisr.service";
import AddBtn from "@/app/_components/AddBtn/AddBtn";

export default async function ProductDetails(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const productId = params.id;

  const myProduct = await getSingleProduct(productId);

  return (
    <>
      <div className="w-[80%] mx-auto my-4  py-5 flex">
        <div className="w-1/4 p-4">
          <Image
            src={`${myProduct?.imageCover}`}
            alt={`${myProduct?.title}`}
            width={300}
            height={300}
            className="w-full"
          ></Image>
          <div className="flex  flex-wrap">
            {myProduct?.images.map((src) => {
              return (
                <div key={src} className="w-1/3 my-2">
                  <Image
                    src={src}
                    alt={src}
                    width={300}
                    height={300}
                    className="w-full"
                  ></Image>
                </div>
              );
            })}
          </div>
        </div>

        <div className="w-3/4 p-4">
          <div className="flex gap-4 items-center justify-start">
            <span className="rounded-lg bg-[#F0FDF4] text-[#15803D] text-xs px-4 font-bold">
              {myProduct?.category.name}
            </span>
            <span className="rounded-lg bg-[#F3F4F6] text-[##364153] text-xs px-4 font-bold">
              {myProduct?.brand.name}
            </span>
          </div>

          <h2 className="text-3xl font-bold my-4">{myProduct?.title}</h2>

          <div className="flex rate my-8">
            <div className="flex items-center gap-1 text-yellow-400">
              {Array.from({ length: 5 }, (_, i) =>
                i <div Math.round(myProduct?.ratingsAverage || 0) ? (
                  <FaStar key={i} />
                ) : (
                  <FaRegStar key={i} />
                ),
              )}
            </div>

            <span className="ms-3">{myProduct?.ratingsAverage}</span>
            <span className="ms-1">{`(${myProduct?.ratingsQuantity})`}</span>
          </div>
          <div className="price flex justify-between items-center ">
            {myProduct?.priceAfterDiscount ? (
              <>
                <div className="flex gap-3 items-center">
                  <span className="text-[#16A34A] text-3xl font-bold">
                    {myProduct?.priceAfterDiscount} EGP
                  </span>
                  <span className="text-[#6A7282]  line-through text-3xl font-bold">
                    {myProduct.price} EGP
                  </span>
                </div>
              </>
            ) : (
              <span className="text-3xl font-bold">{myProduct?.price} EGP</span>
            )}
          </div>
          <h3 className="my-9 ">{myProduct?.description}</h3>

          <AddBtn
            id={myProduct?.id}
            classes="rounded-lg w-full size-10 text-2xl font-bold bg-[#16A34A]  cursor-pointer text-white"
            word=" Add To Cart"
          />
        </div>
      </div>
    </>
  );
}
