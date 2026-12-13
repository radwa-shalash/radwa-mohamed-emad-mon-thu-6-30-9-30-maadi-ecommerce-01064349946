import React from "react";
import { SubcategoryType } from "@/api/types/product.type";
import Image from "next/image";
import { FaArrowRightLong, FaFolderOpen } from "react-icons/fa6";
import Link from "next/link";

export default function SubCategoriesCard({
  subCategory,
}: {
  subCategory: SubcategoryType;
}) {
  return (
    <>
      <Link
        href={``}
        className="flex flex-col items-start rounded-2xl border border-gray-100 bg-white p-6 shadow-sm  transition-all duration-400 hover:shadow-xl hover:cursor-pointer hover:-translate-y-2  group "
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 backdrop-blur text-green-600 group-hover:bg-green-100">
          <FaFolderOpen size={30} />
        </div>

        <p className=" mt-4 text-lg font-bold text-gray-900 group-hover:text-green-600">
          {subCategory.name}
        </p>
        <p className=" flex items-center gap-1 mt-2 text-sm font-medium invisible text-green-600 transition-all duration-400 group-hover:visible">
          Browse Products <FaArrowRightLong />
        </p>
      </Link>
    </>
  );
}
