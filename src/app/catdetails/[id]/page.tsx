import {
  getSingleCategory,
  getSubCatByCat,
} from "@/api/services/routmisr.service";
import Link from "next/link";
import PageHeader from "./../../_components/PageHeader/PageHeader";
import EmptyData from "@/app/_components/EmptyData/EmptyData";
import SubCategoriesCard from "@/app/_components/SubCategoriesCard/SubCategoriesCard";
import { FaArrowLeftLong } from "react-icons/fa6";

export default async function CatDetails(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const CatId = params.id;

  const myCat = await getSingleCategory(CatId);
  const visibleSubCat = await getSubCatByCat(CatId);

  return (
    <>
      <PageHeader
        gradientColor="from-green-600 to-green-400"
        mainLink={myCat?.name!}
        mainHeader={myCat?.name!}
        mainSentence={`Choose a subcategory to browse products`}
        isCatDetails={true}
        imgSrc={myCat?.image}
      />

      {/* -------------------------------------------------------------------------------------- */}
      <div className="flex flex-wrap items-center gap-3 bg-slate-50 px-6 py-4">
        {/* Back to Categories */}
        <Link
          href="/categories"
          className="flex items-center gap-1 text-lg text-slate-500 mt-4  transition hover:text-green-600"
        >
          <FaArrowLeftLong /> Back to Categories
        </Link>
      </div>

      {/* --------------------------------------------------------------------------------------- */}

      <div className="flex flex-wrap items-center gap-3  bg-slate-50 px-6 py-4">
        <p className="mb-6 font-bold text-lg">
          {visibleSubCat?.length} Subcategories in {myCat?.name}
        </p>
      </div>

      {visibleSubCat?.length === 0 ? (
        <EmptyData />
      ) : (
        <div className="w-[90%] mx-auto my-8 flex flex-wrap">
          {visibleSubCat?.map((subCategory) => (
            <div
              key={subCategory._id}
              className="p-2 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/4"
            >
              <SubCategoriesCard subCategory={subCategory} />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
