// import { Product } from "@/components/product/content.product";
import { ProductItem } from "@/interfaces/interfaces";

export const products: ProductItem[] = [
  {
    name: "Thịt dê tươi",
    description: "Thịt dê tươi ngon, mềm ngọt, giàu dinh dưỡng, phù hợp cho các món lẩu, nướng và hấp.",
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/hero.webp`,
    price: "Liên hệ báo giá",
    badge: "Bán chạy",
  },
  {
    name: "Thịt dê quay",
    description: "Thịt dê quay giòn rụm, thơm ngon, đậm vị, thích hợp cho các bữa tiệc và dịp đặc biệt.",
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/de-quay.jpg`,
    price: "Liên hệ báo giá",
    badge: "Mới",
  },
  {
    name: "Ngọc dương dê",
    description: "Ngọc dương dê bổ dưỡng, giàu đạm, thường được dùng để hầm thuốc bắc hoặc ngâm rượu.",
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/ngoc-duong-de.jpg`,
    price: "Liên hệ báo giá",
    badge: 'Cao cấp'
  },
  {
    name: "Tiết canh dê",
    description: "Tiết canh dê tươi ngon, được chế biến từ tiết dê sạch, đảm bảo an toàn và đúng chuẩn.",
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/tiet-canh-de.jpg`,
    price: "Liên hệ báo giá",
  },
  {
    name: "Đuôi dê",
    description: "Đuôi dê giòn sần sật, giàu collagen, thích hợp cho các món hầm, tiềm thuốc bắc.",
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/duoi-de.jpg`,
    price: "Liên hệ báo giá",
    badge: "Đặc biệt",
  },
  {
    name: "Lòng dê",
    description: "Lòng dê tươi, sạch, giòn dai, là nguyên liệu lý tưởng cho các món xào, nướng hoặc hấp.",
    image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/long-de.webp`,
    price: "Liên hệ báo giá",
    badge: "Đặc biệt",
  },
]


export const categories = [
  { id: "all", name: "Tất cả", count: products.length },
  { id: "thit-de-tuoi", name: "Thịt dê tươi", count: 5 },
  { id: "xuong-de", name: "Xương dê", count: 1 },
  { id: "noi-tang", name: "Nội tạng", count: 2 },
]

export const priceRanges = [
  { id: "all", name: "Tất cả mức giá", min: 0, max: Number.POSITIVE_INFINITY },
  { id: "under-200k", name: "Dưới 200.000đ", min: 0, max: 200000 },
  { id: "200k-300k", name: "200.000đ - 300.000đ", min: 200000, max: 300000 },
  { id: "above-300k", name: "Trên 300.000đ", min: 300000, max: Number.POSITIVE_INFINITY },
]

export const sortOptions = [
  { id: "default", name: "Mặc định" },
  { id: "price-asc", name: "Giá thấp đến cao" },
  { id: "price-desc", name: "Giá cao đến thấp" },
  { id: "newest", name: "Mới nhất" },
]