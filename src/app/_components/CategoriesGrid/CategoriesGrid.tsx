import { CategoryType } from "@/api/types/product.type";
import React from "react";
import CategoriesCard from "../CategoriesCard/CategoriesCard";
import { getAllCategories } from "@/api/services/routmisr.service";

export default async function CategoriesGrid() {
  const allCategories = await getAllCategories();

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto flex max-w-[1408px] flex-wrap gap-5">
        {allCategories?.map((category) => {
          return (
            <div
              key={category._id}
              className="w-[calc(50%-0.75rem)] md:w-[calc(25%-1rem)] xl:w-[calc(20%-1.25rem)]"
            >
              <CategoriesCard category={category} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
