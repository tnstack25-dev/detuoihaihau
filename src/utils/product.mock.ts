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