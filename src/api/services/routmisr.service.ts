import { ProductType, CategoryType, BrandType, SubcategoryType } from "./../types/product.type";

export async function getAllProducts(
  type?: string,
  id?: string,
): Promise<ProductType[] | undefined> {
  try {
    const res = await fetch(
      id && type
        ? `https://ecommerce.routemisr.com/api/v1/products?${type}=${id}`
        : `https://ecommerce.routemisr.com/api/v1/products`,
      {
        cache: "force-cache",
      },
    );
    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}
// -------------------------------------------------------------------------------------------------------------------------------------
export async function getSingleProduct(
  id: string,
): Promise<ProductType | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
    );
    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}
// --------------------------------------------------------------------------------------------------------------------------------------
export async function getAllCategories(): Promise<CategoryType[] | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories`,
    );
    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}
// ---------------------------------------------------------------------------------------------------------------------------------------
export async function getAllBrands(): Promise<BrandType[] | undefined> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands`);
    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}
// --------------------------------------------------------------------------------------------------------------------------
export async function getSingleBrands(
  id: string,
): Promise<BrandType | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/brands/${id}`,
    );
    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}
// ---------------------------------------------------------------------------------------------------------------------------
export async function getSingleCategory(
  id: string,
): Promise<CategoryType | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${id}`,
    );
    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}
// -------------------------------------------------------------------------------------------------------------------------------
export async function getSubCatByCat(
  id: string,
): Promise<SubcategoryType[] | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${id}/subcategories`,
    );
    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}
