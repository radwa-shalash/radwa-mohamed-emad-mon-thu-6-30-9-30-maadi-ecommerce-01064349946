import Image from "next/image";
import { FaRegStar, FaStar } from "react-icons/fa6";
import { ProductType } from "./../../../api/types/product.type";
import AddBtn from "../AddBtn/AddBtn";
import { FiEye, FiHeart, FiRefreshCw } from "react-icons/fi";
import Link from "next/link";

const actions = [
  {
    Icon: FiHeart,
    label: "Add to wishlist",
    link: "/wishlist",
    hoverColor: "hover:text-red-600",
  },
  {
    Icon: FiRefreshCw,
    label: "Compare",
    link: "/",
    hoverColor: "hover:text-green-600",
  },
  {
    Icon: FiEye,
    label: "Quick view",
    link: "/",
    hoverColor: "hover:text-green-600",
  },
];

export default function ProductCard({ product }: { product: ProductType }) {
  const discountPercent =
  product.priceAfterDiscount && product.price
    ? Math.round(
        ((product.price - product.priceAfterDiscount) / product.price) * 100,
      )
    : 0;
  return (
      <div className="relative border rounded-lg p-3 hover:shadow-2xl hover:-translate-y-[1.5%] transition-all duration-300">
      {/* dicount badge*/}
      {discountPercent > 0 && (
        <span className="absolute left-2 top-5 z-10 rounded-sm bg-red-500 px-2 py-1 text-xs font-semibold text-white shadow">
          -{discountPercent}%
        </span>
      )}

      {/* extended link cover the whole card*/}
      <Link
        href={`/productdetails/${product._id}`}
        aria-label={product.title}
        className="block after:absolute after:inset-0 after:content-['']"
      >
        <Image
          src={product.imageCover}
          alt={product.title}
          width={300}
          height={300}
          className="w-full"
        />
        <p className="text-xs mt-1">{product.category.name}</p>
        <h2 className="line-clamp-1 text-base">{product.title}</h2>
      </Link>

      <div className="flex rate">
        <div className="flex items-center gap-1 text-yellow-400">
          {Array.from({ length: 5 }, (_, i) =>
            i < Math.round(product?.ratingsAverage || 0) ? (
              <FaStar key={i} />
            ) : (
              <FaRegStar key={i} />
            ),
          )}
        </div>

        <span className="ms-1">{product.ratingsAverage}</span>
        <span className="ms-1">{`(${product.ratingsQuantity})`}</span>
      </div>

      <div className="price flex justify-between items-center">
        {product.priceAfterDiscount ? (
          <div className="flex gap-3 items-center">
            <span className="text-[#16A34A] font-bold text-lg">
              {product.priceAfterDiscount} EGP
            </span>
            <span className="text-[#6A7282] line-through text-sm">
              {product.price} EGP
            </span>
          </div>
        ) : (
          <span className="font-bold text-lg">{product.price} EGP</span>
        )}

        {/* to make the btn over the covered layered link */}
        <div className="relative z-10">
          <AddBtn id={product.id} classes="rounded-full size-10 text-2xl font-bold bg-[#16A34A]  cursor-pointer text-white" word="+" />
        </div>
      </div>

      <div className="absolute right-2 top-2 z-10 flex flex-col gap-2">
        {actions.map(({ Icon, label, link, hoverColor }) => (
          <Link
            href={link}
            key={label}
            aria-label={label}
            className={`flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-500 shadow-sm transition ${hoverColor}`}
          >
            <Icon size={15} />
          </Link>
        ))}
      </div>
    </div>
  );
}
