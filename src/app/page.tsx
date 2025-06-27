import BackToTopButton from "@/components/button/back.totop.button"
import ContactButtons from "@/components/button/contact.button"
import ContentHome from "@/components/home/content.home"
import { ICategory, IProduct } from "@/types/product"
import { customFetchAPIs } from "@/utils/custom.fetch"


const HomePage = async () => {
  const fetchListProducts = await customFetchAPIs<IProduct[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wc/v3/products`,
    method: 'GET',
  })

  const fetchListCategories = await customFetchAPIs<ICategory[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wc/v3/products/categories`,
    method: 'GET',
  })

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 overflow-hidden">
      <main>
        <ContentHome listProducts={fetchListProducts} listCategories={fetchListCategories} />
      </main>
      <ContactButtons />
      <BackToTopButton />
    </div>
  )
}

export default HomePage