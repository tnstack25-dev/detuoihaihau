import { Clock, MapPin, Phone } from 'lucide-react';
import { ContactItem } from "@/interfaces/interfaces";

export const contactItems: ContactItem[] = [
  {
    icon: <MapPin className="text-red-600" size={24} />,
    title: "Địa chỉ",
    content: "Xóm 2, Hải Xuân, Hải Hậu, Nam Định",
  },
  {
    icon: <Phone className="text-red-600" size={24} />,
    title: "Điện thoại",
    content: "0388700628",
  },
  {
    icon: <Clock   className="text-red-600" size={24} />,
    title: "Giờ mở cửa",
    content: "Thứ 2 - Chủ nhật: 5:00 - 16:00",
  },
]