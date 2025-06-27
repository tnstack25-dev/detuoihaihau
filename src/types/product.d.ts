/** Thể hiện một danh mục hoặc tag */
interface TaxonomyTerm {
  id: number;
  name: string;
  slug: string;
}

export interface IProduct {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  status: string;
  description: string;
  short_description: string;
  sku: string;
  price: number;
  regular_price: number;
  sale_price: number;
  categories: TaxonomyTerm[];
  brands?: TaxonomyTerm[];
  tags?: TaxonomyTerm[];
  images?: IWPImage[];
  attributes?: [
    {
      id: number;
      name: string;
      slug: string;
      position: number;
      visible: boolean;
      variation: boolean;
      options: string[];
    }
  ];
  stock_status: string;
  stock_quantity?: number;
  has_options: boolean;
  type: 'simple' | 'variable' | 'grouped' | 'external';
  status: 'draft' | 'pending' | 'private' | 'publish';
  yoast_head_json: {
    title: string;
    description: string;
    og_title: string;
    og_description: string;
  }
  related_ids: string[];
  date_created: string;
  date_created_gmt: string;
  date_modified: string;
  date_modified_gmt: string;
}

export interface IVariant {
  id: number;
  type: string;
  description: string;
  permalink: string;
  sku: string;
  price: number;
  regular_price: number;
  sale_price: number;
  status: string;
  stock_status: string;
  stock_quantity?: number;
  manage_stock: boolean;
  image?: IWPImage;
  attributes: [
    {
      id: number;
      name: string;
      slug: string;
      option: string;
    }
  ];
  menu_order: number;
  name: string;
  parent_id: number;
}


export interface IReviews {
  id: number;
  date_created: string;
  date_created_gmt: string;
  formatted_date_created: string;
  reviewer: string;
  reviewer_email: string;
  review: string;
  rating: number;
  verified: boolean;
  product_id: number;
  product_name: string;
  product_image: string;
  reviewer: string;
  review: string;
  rating: number;
  verified: boolean;
  reviewer_avatar_urls: {
    [key: string]: string;
  }
}

export interface ICategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  display: 'default' | 'products' | 'subcategories' | 'both';
  parent?: number;
  count?: number;
  image?: IWPImage;
  menu_order?: number;
  yoast_head_json?: {
    title: string;
    description: string;
    og_title: string;
    og_description: string;
  };
  meta_data?: Array<{
    id: number;
    key: string;
    value: unknown;
  }>;
}