import React from "react";
import { CategoryType } from "@/api/types/product.type";
import Image from "next/image";
import { FaArrowRightLong } from "react-icons/fa6";
import Link from "next/link";

export default function CategoriesCard({ category }: { category: CategoryType }) {
  return (
    <>

      <Link
        href={`/catdetails/${category._id}`}
        className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-6 shadow-sm  transition-all duration-400 hover:shadow-xl hover:cursor-pointer hover:-translate-y-2  group "
      >
        <div className="w-full rounded-lg ">

            <Image
              src={category.image}
              alt={category.name}
              width={300}
              height={300}
              className=" w-full object-cover relative h-56  transition-all duration-400 overflow-hidden rounded-lg  group-hover:scale-110"
            />
     </div>

        <p className=" mt-4 text-md font-bold text-gray-900 group-hover:text-green-600">
          {category.name}
        </p>
        <p className=" flex items-center gap-1 mt-2 text-sm font-medium invisible text-green-600 transition-all duration-400 group-hover:visible">
          View SubCategories <FaArrowRightLong />{" "}
        </p>
      </Link>
    </>
  );
}
