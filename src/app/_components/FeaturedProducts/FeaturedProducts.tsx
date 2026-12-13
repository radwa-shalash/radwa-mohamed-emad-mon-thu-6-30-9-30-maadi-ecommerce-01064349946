import { getAllProducts } from "@/api/services/routmisr.service";
import ProductCard from "../ProductCard/ProductCard";
import Link from "next/link";

export default async function FeaturedProducts() {
  const allProducts = await getAllProducts();

  return (
    <>
      
       <div className="w-[90%] mx-auto my-8 flex flex-wrap">
      {allProducts?.map((product) => (
        <div key={product._id} className="p-2 w-full lg:w-1/4 xl:w-1/5">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
    </>
  );
}
