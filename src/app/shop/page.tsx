import PageHeader from "./../_components/PageHeader/PageHeader";
import { FiBox } from "react-icons/fi";
import { getAllProducts } from "@/api/services/routmisr.service";
import FeaturedProducts from "../_components/FeaturedProducts/FeaturedProducts";

export default async function ShopPage() {
  const products = await getAllProducts();
  return (
    <>

      <PageHeader
        gradientColor="from-green-600 to-green-400"
        mainLink="All Products"
        mainHeader="All Products"
        mainSentence="Explore our complete product collection"
        Icon={FiBox}
      
      />
      <div className="container mx-auto px-4 py-8">
        <p className="mb-6 text-sm text-gray-500">
          Showing {products?.length} products
        </p>
        <FeaturedProducts />
      </div>
    </>
  );
}
