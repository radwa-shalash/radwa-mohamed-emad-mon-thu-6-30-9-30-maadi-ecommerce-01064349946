import {
  getAllProducts,
  getSingleBrands,
} from "@/api/services/routmisr.service";
import Link from "next/link";
import React from "react";
import { FaFilter } from "react-icons/fa6";
import { IoClose, IoPricetag } from "react-icons/io5";
import PageHeader from "./../../_components/PageHeader/PageHeader";
import ProductCard from "@/app/_components/ProductCard/ProductCard";
import EmptyData from "@/app/_components/EmptyData/EmptyData";

export default async function BrandDetails(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const brandId = params.id;

  const myBrand = await getSingleBrands(brandId);
  const visibleProducts = await getAllProducts("brand", brandId);

  return (
    <>
      <PageHeader
        gradientColor="from-green-600 to-green-400"
        mainLink={myBrand?.name!}
        mainHeader={myBrand?.name!}
        mainSentence={`Shop ${myBrand?.name} products`}
        isBrandDetails={true}
        imgSrc={myBrand?.image}
      />

      {/* -------------------------------------------------------------------------------------- */}
      <div className="flex flex-wrap items-center gap-3 bg-slate-50 px-6 py-4">
        {/* Label */}
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <FaFilter className="h-3.5 w-3.5" />
          <span>Active Filters:</span>
        </div>

        {/* Chips */}

        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-full bg-violet-100 py-1.5 pl-3 pr-2 text-sm font-medium text-violet-700 transition hover:bg-violet-200"
        >
          <IoPricetag className="h-3.5 w-3.5" />
          {myBrand?.name}
          <IoClose className="h-4 w-4" />
        </Link>

        {/* Clear all */}
        <Link
          href="/shop"
          className="text-sm text-slate-500 underline underline-offset-4 transition hover:text-slate-800"
        >
          Clear all
        </Link>
      </div>

      {/* --------------------------------------------------------------------------------------- */}

      <div className="flex flex-wrap items-center gap-3  bg-slate-50 px-6 py-4">
        <p className="mb-6 text-sm text-gray-500">
          Showing {visibleProducts?.length} products
        </p>
      </div>

      {visibleProducts?.length === 0 ? (
        <EmptyData />
      ) : (
        <div className="w-[90%] mx-auto my-8 flex flex-wrap">
          {visibleProducts?.map((product) => (
            <div key={product._id} className="p-2 w-full lg:w-1/4 xl:w-1/5">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
