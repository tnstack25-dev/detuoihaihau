import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import RelatedProducts from "@/components/product-detail/related.products"
import DetailProduct from "@/components/product-detail/detail.product"
import ImageProduct from "@/components/product-detail/image.product"
import InfoProduct from "@/components/product-detail/info.product"
import { customFetchAPIs } from "@/utils/custom.fetch"
import { IProduct, IReviews, IVariant } from "@/types/product"
import { Metadata } from "next"


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const parseId = (slug?.split('.html')[0])?.split('-') ?? []
  const id = parseId[parseId.length - 1]

  const product = await customFetchAPIs<IProduct>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wc/v3/products/${id}`,
    method: 'GET',
  })

  if (!product) {
    return {
      title: 'Sản phẩm không tìm thấy',
      description: 'Không tìm thấy sản phẩm bạn yêu cầu.',
    }
  }

  const stripHtml = (html: string): string => html.replace(/<[^>]*>?/gm, '').trim()

  const title = `${product.name} – Dê tươi Hải Hậu – Khương Hải Linh`
  const description = stripHtml(product.short_description) ||
    `Mua ${product.name}, dê tươi Hải Hậu – Khương Hải Linh: ngon, bổ dưỡng và an toàn.`
  const keywords = [
    product.name,
    'dê tươi Hải Hậu',
    'Khương Hải Linh',
    product.categories?.map(category => category.name).join(', '),
  ]
    .filter(Boolean)
    .join(', ')

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: 'website',
      images: [
        `${process.env.NEXT_PUBLIC_API_URL}/${product.images?.[0]?.src}`,
      ],
      url: `${process.env.NEXT_PUBLIC_SITE_URL}/san-pham/${slug}.html`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${process.env.NEXT_PUBLIC_API_URL}/${product.images?.[0]?.src}`],
    }
  }
}

export async function generateStaticParams() {
  const products = await customFetchAPIs<IProduct[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wc/v3/products`,
    method: 'GET',
    queryParams: {
      per_page: 100,
      page: 1,
    },
  })

  return products.map(product => ({
    slug: `${product.slug}-${product.id}.html`,
  }))
}

const ProductDetailPage = async ({ params } : { params: Promise<{ slug: string }> }) => {
  const { slug } = await params
  const parseId = (slug?.split('.html')[0])?.split('-') ?? []
  const id = parseId[parseId.length - 1]

  const fetchInfoProduct = await customFetchAPIs<IProduct>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wc/v3/products/${id}`,
    method: 'GET',
  })

  const fetchVariant = await customFetchAPIs<IVariant[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wc/v3/products/${id}/variations`,
    method: 'GET',
  })

  const fetchReviews = await customFetchAPIs<IReviews[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wc/store/v1/products/reviews?product_id=${id}`,
    method: 'GET',
  })

  const fetchRelatedProducts = await customFetchAPIs<IProduct[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wc/v3/products?include=${fetchInfoProduct.related_ids}`,
    method: 'GET',
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-gray-900">
            Trang chủ
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-gray-900">
            Sản phẩm
          </Link>
          <span>/</span>
          <span className="text-gray-900">{fetchInfoProduct.name}</span>
        </nav>

        {/* Back Button */}
        <Link
          href="/san-pham"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại danh sách sản phẩm
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <ImageProduct />

          {/* Product Info */}
          <InfoProduct productInfo={fetchInfoProduct} productVariants={fetchVariant} />
        </div>

        {/* Product Details Tabs */}
        <DetailProduct reviews={fetchReviews} />

        {/* Related Products */}
        <RelatedProducts relatedProducts={fetchRelatedProducts} />
      </div>
    </div>
  )
}

export default ProductDetailPage