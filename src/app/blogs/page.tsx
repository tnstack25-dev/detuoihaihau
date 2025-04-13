import AppHeader from "@/components/app.header"
import BackToTopButton from "@/components/button/back.totop.button"
import ContactButtons from "@/components/button/contact.button"
import FormBlog from "@/components/blog/form.blog"
import FeaturedBlog from "@/components/blog/featured.blog"
import RecentBlog from "@/components/blog/recent.blog"
import HeroBlog from "@/components/blog/hero.blog"
// import CategoryBlog from "@/components/blog/category.blog"


const BlogPage = () => {

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <AppHeader />
      <main className="pt-[75px] container mx-auto px-4">
        {/* Hero Section */}
        <HeroBlog />

        {/* Categories */}
        {/* <CategoryBlog /> */}

        {/* Featured Posts */}
        <FeaturedBlog />

        {/* Recent Posts */}
        <RecentBlog />

        {/* Newsletter */}
        <FormBlog />
      </main>

      <ContactButtons />
      <BackToTopButton />
    </div>
  )
}

export default BlogPage