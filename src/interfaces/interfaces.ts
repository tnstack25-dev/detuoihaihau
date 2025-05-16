export interface FeatureItem {
  icon: React.ReactNode
  title: string
  description: string
}

export interface ProductItem {
  name: string
  description: string
  image: string
  price: string
  badge?: string
}

export interface TestimonialItem {
  comment: string
  name: string
  role: string
  avatar: string
}

export interface ContactItem {
  icon: React.ReactNode
  title: string
  content: string
  url: string
}