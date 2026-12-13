import React from 'react'
import BrandsGrid from './../_components/BrandsGrid/BrandsGrid';
import { FaTags } from 'react-icons/fa6';
import PageHeader from './../_components/PageHeader/PageHeader';

export default function Brands() {
  return (<>

      <PageHeader
            gradientColor="from-violet-600 to-violet-400"
            mainLink="Brands"
            mainHeader="Top Brands"
            mainSentence="Shop from your favorite brands"
            Icon={FaTags}
          />
    <BrandsGrid/></>
  )
}
