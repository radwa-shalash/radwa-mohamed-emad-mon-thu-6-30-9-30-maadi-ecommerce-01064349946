import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import { IconType } from "react-icons";

export default function PageHeader({
  gradientColor,
  mainLink,
  mainHeader,
  mainSentence,
  Icon,
  isBrandDetails = false,
  isCatDetails = false,
  imgSrc = "",
}: {
  gradientColor: string;
  mainLink: string;
  mainHeader: string;
  mainSentence: string;
  Icon?: IconType;
  isBrandDetails?: boolean;
  isCatDetails?: boolean;
  imgSrc?: string;
}) {
  return (
    <div className={`bg-linear-to-br ${gradientColor} text-white`}>
      <div className="container mx-auto px-4 py-12">
        <nav className="mb-6 flex items-center gap-2 text-sm ">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <FiChevronRight />

          {isBrandDetails ? (
            <>
              {" "}
              <Link href="/brands" className="hover:text-white ">
                Brand
              </Link>
              <FiChevronRight />
              <span className="text-white">{mainLink}</span>
            </>
          ) : isCatDetails ? (
            <>
              {" "}
              <Link href="/categories" className="hover:text-white ">
                Categories
              </Link>
              <FiChevronRight />
              <span className="text-white">{mainLink}</span>
            </>
          ) : (
            <span className="text-white">{mainLink}</span>
          )}
        </nav>

        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
            {Icon ? (
              <Icon size={30} />
            ) : (
              <img
                alt="BrandImage"
                className="w-10 h-10 object-contain"
                src={imgSrc}
              />
            )}
          </div>
          <div>
            <h1 className="text-4xl font-bold">{mainHeader}</h1>
            <p className="mt-1 text-green-100">{mainSentence}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
