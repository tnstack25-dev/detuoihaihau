import { Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Facebook,
  Instagram,
  Youtube,
} from 'lucide-react'

export const contactInfo = [
  {
    icon: Phone,
    title: "Điện thoại",
    content: "0388 700 628",
    description: "Hotline hỗ trợ 24/7",
    action: "tel:0388700628",
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    icon: Mail,
    title: "Email",
    content: "detuoihaihau@gmail.com",
    description: "Gửi email cho chúng tôi",
    action: "mailto:detuoihaihau@gmail.com",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    icon: MapPin,
    title: "Địa chỉ",
    content: "Xóm 2, Hải Xuân - Hải Hậu - Nam Định",
    description: "Trang trại và cửa hàng",
    action: "#map",
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    icon: Clock,
    title: "Giờ làm việc",
    content: "6:00 - 20:00",
    description: "Thứ 2 - Chủ nhật",
    action: null,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
]

export const socialLinks = [
  {
    icon: Facebook,
    name: "Facebook",
    url: "#",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: MessageCircle,
    name: "Zalo",
    url: "https://zalo.me/0388700628",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    icon: Instagram,
    name: "Instagram",
    url: "#",
    color: "text-pink-500",
    bg: "bg-pink-50",
  },
  {
    icon: Youtube,
    name: "YouTube",
    url: "#",
    color: "text-red-500",
    bg: "bg-red-50",
  },
]