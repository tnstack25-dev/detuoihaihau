import ContentProduct from "@/components/product/content.product"
import HeroProduct from "@/components/product/hero.product"
import { ICategory } from "@/types/product"
// import { IProduct } from "@/types/product"
import { customFetchAPIs } from "@/utils/custom.fetch"
import { Metadata } from "next"

interface ISearchParams {
  page: string
  limit: string
}
export const revalidate = 60;
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Sản phẩm – Dê tươi Hải Hậu – Khương Hải Linh',
    keywords: 'dê tươi Hải Hậu, thịt dê tươi, sản phẩm dê tươi, Khương Hải Linh',
    description: 'Khám phá các sản phẩm dê tươi Hải Hậu chất lượng cao từ Khương Hải Linh. Đa dạng lựa chọn, đảm bảo độ tươi ngon và an toàn.',
    openGraph: {
      title: 'Sản phẩm – Dê tươi Hải Hậu – Khương Hải Linh',
      description: 'Khám phá các sản phẩm dê tươi Hải Hậu chất lượng cao từ Khương Hải Linh. Đa dạng lựa chọn, đảm bảo độ tươi ngon và an toàn.',
      type: 'website',
      url: `/san-pham`,
      images: [`${process.env.NEXT_PUBLIC_API_URL}/wp-content/uploads/2025/05/banner-1-scaled.png`],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Sản phẩm – Dê tươi Hải Hậu – Khương Hải Linh',
      description: 'Khám phá các sản phẩm dê tươi Hải Hậu chất lượng cao từ Khương Hải Linh. Đa dạng lựa chọn, đảm bảo độ tươi ngon và an toàn.',
      images: [`${process.env.NEXT_PUBLIC_API_URL}/wp-content/uploads/2025/05/banner-1-scaled.png`],
    },
  };
}

const ProductPage = async ({ searchParams } : { searchParams: Promise<ISearchParams> }) => {
  const { page, limit } = await searchParams
  const pageNumber = parseInt(page, 10) || 1
  const limitNumber = parseInt(limit, 10) || 9

  const fetchListCategories = await customFetchAPIs<ICategory[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wc/v3/products/categories`,
    method: 'GET',
    nextOptions: { revalidate: 60 },
  })

  const resListProducts = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/wp-json/wc/v3/products?per_page=${limitNumber}&page=${pageNumber}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    next: { revalidate: 60 },
  })
  const fetchListProducts = resListProducts.ok ? await resListProducts.json() : []

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Simple Hero */}
      <HeroProduct />

      {/* Content Product */}
      <ContentProduct
        listCategories={fetchListCategories.length > 0 ? fetchListCategories : []}
        listProducts={fetchListProducts.length > 0 ? fetchListProducts : []}
      />
    </div>
  )
}

export default ProductPage