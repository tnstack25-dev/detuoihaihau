import { TestimonialItem } from "@/interfaces/interfaces";

export const testimonials: TestimonialItem[] = [
  {
    comment:
      "Thịt tươi ngon, chất lượng cao. Tôi rất hài lòng với dịch vụ của cửa hàng. Nhân viên nhiệt tình, giao hàng nhanh chóng.",
    name: "Nguyễn Văn Khánh",
    role: "Khách hàng thường xuyên",
    avatar: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/users/us1.png`,
  },
  {
    comment:
      "Đã mua thịt ở đây nhiều lần và luôn hài lòng với chất lượng. Thịt tươi ngon, giá cả hợp lý, dịch vụ tốt.",
    name: "Trần Thị Ngọc",
    role: "Khách hàng thường xuyên",
    avatar: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/users/us1.png`,
  },
  {
    comment:
      "Cửa hàng có nhiều loại thịt đa dạng, chất lượng tốt. Nhân viên tư vấn nhiệt tình, giúp tôi chọn được loại thịt phù hợp.",
    name: "Lê Văn Hùng",
    role: "Khách hàng mới",
    avatar: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/users/us1.png`,
  },
]