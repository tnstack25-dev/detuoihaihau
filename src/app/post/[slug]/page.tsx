import HeroBlogDetail from "@/components/blog/blog-detail/hero.blog.detail"
import ContentBlogDetail from "@/components/blog/blog-detail/content.blog.detail"
import { customFetchAPIs } from "@/utils/custom.fetch"
import { Metadata } from "next";
import { getIdFromSlug } from "@/utils/utils";
import RelatedBlog from "@/components/blog/blog-detail/related.blog";

interface MetaProps {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: MetaProps ): Promise<Metadata> {
  const { slug } = await params;
  const id = getIdFromSlug(slug);

  // fetch data
  const fetchInfoBlog = await customFetchAPIs<IBlogPost>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wp/v2/posts/${id}`,
    method: "GET",
  })


  return {
    title: fetchInfoBlog.title,
    description: fetchInfoBlog.excerpt,
    keywords: fetchInfoBlog.tags.map((tag) => tag.name).join(", "),
    authors: [
      {
        name: "Dê tươi Hải Hậu",
        url: "https://detuoihaihau.com",
      },
    ],
    openGraph: {
      title: 'thenam2kx - Beyond Your Coding Skills',
      description: 'Beyond Your Coding Skills',
      type: 'website',
      url: `https://detuoihaihau.com/${slug}-${id}.html`,
      images: [`${fetchInfoBlog?.featured_media?.url}`],
    },
  };
}

export async function generateStaticParams() {

  return [
    { slug: 'thit-de-ham-thuoc-bac-thom-ngot-bo-duong-191.html' },
    { slug: 'canh-chua-thit-de-mon-la-mieng-cho-ngay-mat-troi-190.html' },
    { slug: 'cong-thuc-de-hap-tieu-xanh-chuan-vi-mem-ngot-cay-nong-189.html' },
    { slug: 'de-tuoi-hai-hau-nguon-goc-thit-de-thit-de-sach-188.html' },
    { slug: 'thit-de-xao-lan-cach-lam-mon-de-xao-lan-thom-ngon-chuan-vi-187.html' },
    { slug: 'nhung-loi-ich-cua-thit-de-tuoi-186.html' },
  ]

}

const BlogDetailPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params

  const id = getIdFromSlug(slug);

  const fetchInfoBlog = await customFetchAPIs<IBlogPost>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wp/v2/posts/${id}`,
    method: "GET",
  })

  const fetchRelatedArticles = await customFetchAPIs<IBlogPost[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wp/v2/posts`,
    method: "GET",
  })

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <HeroBlogDetail infoBlog={fetchInfoBlog}  />

      {/* Content */}
      <div className="container px-4 sm:px-6 lg:px-8 py-12 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <ContentBlogDetail infoBlog={fetchInfoBlog} />

          {/* Sidebar */}
          <RelatedBlog listPosts={fetchRelatedArticles} />
        </div>
      </div>
    </div>
  )
}

export default BlogDetailPage
