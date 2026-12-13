import React from "react";
import CategoriesGrid from "./../_components/CategoriesGrid/CategoriesGrid";
import { FaLayerGroup } from "react-icons/fa6";
import PageHeader from "./../_components/PageHeader/PageHeader";

export default function Categories() {
  return (
    <>
      <PageHeader
        gradientColor="from-green-600 to-green-400"
        mainLink="Categories"
        mainHeader="All Categories"
        mainSentence="Browse our wide range of product categories"
        Icon={FaLayerGroup}
      />
      <CategoriesGrid />
    </>
  );
}
