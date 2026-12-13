import Image from "next/image";
import { getAllCategories } from "@/api/services/routmisr.service";

export default async function HomeCateogries() {
  const allCateogries = await getAllCategories();

  return (
    <>
      <div className="w-[90%] mx-auto my-8">
        <div className="flex flex-wrap">
          {allCateogries?.map((cateogry) => {
            return (
              <div key={cateogry._id} className="w-1/2 md:w-1/4 lg:w-1/6  p-2">
                <div className="border rounded-lg p-4 gap-3 shadow hover:shadow-lg transition-all duration-300 flex flex-wrap flex-col items-center">
                  <Image
                    className="size-20 rounded-full"
                    src={cateogry.image}
                    alt={cateogry.name}
                    width={300}
                    height={300}
                  ></Image>
                  <h2> {cateogry.name} </h2>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
