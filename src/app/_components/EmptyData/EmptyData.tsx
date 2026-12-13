import Link from 'next/link'
import React from 'react'
import { FiPackage } from 'react-icons/fi'

export default function EmptyData() {
  return (
  <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-100">
        <FiPackage  size={40} className="text-slate-400" aria-hidden="true" />
      </div>

      <h3 className="text-xl font-bold text-slate-900">No Products Found</h3>
      <p className="mt-2 text-slate-500">No products match your current filters.</p>

      
        <Link
          href="/shop"
          className="mt-6 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-green-700"
        >
          View All Products
        </Link>
    
    </div>
  )
}
