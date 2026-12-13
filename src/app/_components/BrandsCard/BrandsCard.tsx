import React from 'react'
import { BrandType } from '@/api/types/product.type';
import Image from 'next/image';
import { FaArrowRightLong } from 'react-icons/fa6';
import Link from 'next/link';

export default function BrandsCard({brand}:{brand:BrandType}) {
  return (
    <>  <Link href={`/branddetails/${brand._id}`} className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-6 shadow-sm  transition-all duration-400 hover:shadow-xl hover:cursor-pointer hover:-translate-y-2  group " >
    
      <div className="w-full rounded-xl bg-gray-50 p-4">
        
        <div className="relative h-32 w-full transition-all duration-400 overflow-hidden rounded-lg bg-white group-hover:scale-115">
          <Image
            src={brand.image}
            alt={brand.name}
            width={300}
          height={300}
            className=" w-full"
          />
        </div>
      </div>

      <p className=" mt-4 text-sm font-medium text-gray-900 group-hover:text-violet-700">{brand.name}</p>
        <p className=" flex items-center gap-1 mt-2 text-sm font-medium invisible text-violet-700 transition-all duration-400 group-hover:visible">View Products <FaArrowRightLong /> </p>
    </Link></>

  )
}
