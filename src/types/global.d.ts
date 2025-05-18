/* eslint-disable @typescript-eslint/no-explicit-any */
export {};

declare global {
  type SectionRefs = {
    [key: string]: React.RefObject<HTMLElement | null>
  }

  interface Window {
    gtag: (...args: any[]) => void
  }

  interface IRequest {
    url: string;
    method: string;
    body?: { [key: string]: any };
    queryParams?: any;
    useCredentials?: boolean;
    headers?: any;
    nextOption?: any;
  }

  interface IBlogPost {
    id: number;
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    date: string;
    status: string;
    type: string;
    reading_time: string;
    featured_media: {
      url: string;
      alt: string;
      caption: string;
      description: string;
    };
    categories: {
      id: number;
      name: string;
      slug: string;
      link: string;
    }[];
    author: {
      id: number;
      name: string;
      slug: string;
      link: string;
      avatar: string;
    };
    tags: {
      id: number;
      name: string;
      slug: string;
      link: string;
    }[]
  }

  interface ICategory {
    id: number;
    name: string;
    slug: string;
    link: string;
    description: string;
    count: number;
    parent: number;
  }
}