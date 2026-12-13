import { BrandType } from '@/api/types/product.type'
import React from 'react'
import BrandsCard from '../BrandsCard/BrandsCard'
import { getAllBrands } from '@/api/services/routmisr.service'

export default async function BrandsGrid() {




const allBrands = await getAllBrands()





  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto flex max-w-[1408px] flex-wrap gap-6">
        {allBrands?.map((brand) => {
        return  <div
            key={brand._id}
            className="w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] xl:w-[calc(16.666%-1.25rem)]"
          >
            <BrandsCard brand={brand} />
          </div>
        })}
      </div>
    </div>
  )
}
