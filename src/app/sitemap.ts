import { IBlogPost } from '@/types/post';
import { customFetchAPIs } from '@/utils/custom.fetch'
import type { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

  const static_sitemap = [
    {
      url: 'https://detuoihaihau.com',
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 1,
    },
  ]

  const fetchListBlogs = await customFetchAPIs<IBlogPost[]>({
    url: `${process.env.NEXT_PUBLIC_API_URL}/wp-json/wp/v2/posts`,
    method: 'GET',
  }) as IBlogPost[] || []

  const dynamicPostRoutes = fetchListBlogs.map((post) => {
    return {
      url: `${process.env.NEXT_PUBLIC_API_URL}/${post.slug}-${post.id}.html`,
      lastModified: post.date ?? undefined,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    };
  });

  return [...static_sitemap, ...dynamicPostRoutes]
}