import { IBlogPost } from '@/types/post';
import { IProduct } from '@/types/product';
import { customFetchAPIs } from '@/utils/custom.fetch'
import type { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

  function formatDateLocal(dateObj: Date | string): string {
    const date = new Date(dateObj);
    const yyyy = date.getFullYear();

    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  const static_sitemap = [
    {
      url: 'https://detuoihaihau.com',
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 1,
    },
  ]

  // Fetch blog posts
  const fetchListBlogs = await customFetchAPIs<IBlogPost[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wp/v2/posts`,
    method: 'GET',
  }) as IBlogPost[] || []

  const dynamicPostRoutes = fetchListBlogs.map((post) => {
    return {
      url: `${process.env.NEXT_PUBLIC_API_URL}/${post.slug}-${post.id}.html`,
      lastModified: formatDateLocal(post.date) ?? undefined,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    };
  });

  // Fetch products
  const fetchListProducts = await customFetchAPIs<IProduct[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wc/v3/products`,
    method: 'GET',
  }) || []

  const dynamicProductRoutes = fetchListProducts.map(product => ({
    url: `${process.env.NEXT_PUBLIC_API_URL}/san-pham/${product.slug}-${product.id}`,
    lastModified: formatDateLocal(product.date_modified) ? formatDateLocal(new Date(product.date_modified)) : undefined,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  return [...static_sitemap, ...dynamicPostRoutes, ...dynamicProductRoutes]
}