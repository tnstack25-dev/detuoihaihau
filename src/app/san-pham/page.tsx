import ContentProduct from "@/components/product/content.product"
import HeroProduct from "@/components/product/hero.product"
import { ICategory } from "@/types/product"
import { IProduct } from "@/types/product"
import { customFetchAPIs } from "@/utils/custom.fetch"


const ProductPage = async () => {

  const fetchListCategories = await customFetchAPIs<ICategory[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wc/v3/products/categories`,
    method: 'GET',
  })

  const fetchListProducts = await customFetchAPIs<IProduct[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wc/v3/products`,
    method: 'GET',
  })


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Simple Hero */}
      <HeroProduct />

      {/* Content Product */}
      <ContentProduct
        listCategories={fetchListCategories}
        listProducts={fetchListProducts}
      />
    </div>
  )
}

export default ProductPage