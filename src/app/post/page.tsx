import AppHeader from "@/components/app/header/app.header"
import FormBlog from "@/components/blog/form.blog"
import FeaturedBlog from "@/components/blog/featured.blog"
import RecentBlog from "@/components/blog/recent.blog"
import HeroBlog from "@/components/blog/hero.blog"
import { customFetchAPIs } from "@/utils/custom.fetch"
import CategoryBlog from "@/components/blog/category.blog"
import { Metadata } from "next"
import { IBlogPost, ICategoryPost } from "@/types/post"


export const revalidate = 60;
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Tin tức - Dê tươi Hải Hậu - Khương Hải Linh',
    keywords: 'Thịt dê tươi, dê tươi Hải Hậu, dê tươi Khương Hải Linh, thịt dê tươi Hải Hậu, thịt dê tươi Khương Hải Linh',
    description: 'Chia sẻ kiến thức về thịt dê tươi. Các công thức chế biến món ăn từ thịt dê tươi ngon, bổ dưỡng và an toàn.',
    openGraph: {
      title: 'Tin tức - Dê tươi Hải Hậu - Khương Hải Linh',
      description: 'Chia sẻ kiến thức về thịt dê tươi. Các công thức chế biến món ăn từ thịt dê tươi ngon, bổ dưỡng và an toàn.',
      type: 'website',
      images: [`${process.env.NEXT_PUBLIC_API_URL}/wp-content/uploads/2025/05/banner-1-scaled.png`],
    },
  };
}

const BlogPage = async () => {
  const fetchListBlogs = await customFetchAPIs<IBlogPost[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wp/v2/posts`,
    method: 'GET',
    queryParams: {
      per_page: 12,
      page: 1,
    }
  })


  const listOfNewPost = await customFetchAPIs<IBlogPost[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wp/v2/posts`,
    method: 'GET',
    queryParams: {
      per_page: 12,
      page: 1,
      orderby: 'date',
      order: 'desc',
    }
  })


  const fetchListCategories = await customFetchAPIs<ICategoryPost[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wp/v2/categories`,
    method: 'GET',
  })

  return (
    <div className='flex min-h-screen flex-col bg-gray-50 overflow-hidden'>
      {/* Header */}
      <AppHeader />
      <main className='pt-[75px] container mx-auto px-4'>
        {/* Hero Section */}
        <HeroBlog />

        {/* Categories */}
        <CategoryBlog fetchListCategories={fetchListCategories} />

        {/* Featured Posts */}
        <FeaturedBlog fetchListBlogs={fetchListBlogs} />

        {/* Recent Posts */}
        <RecentBlog fetchListBlogs={listOfNewPost} />

        {/* Newsletter */}
        <FormBlog />
      </main>
    </div>
  )
}

export default BlogPage