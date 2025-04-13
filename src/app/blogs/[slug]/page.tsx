import RelatedBlog from "@/components/blog/blog-detail/related.blog"
import HeroBlogDetail from "@/components/blog/blog-detail/hero.blog.detail"
import ContentBlogDetail from "@/components/blog/blog-detail/content.blog.detail"


export const post = {
  id: 123,
  title: "10 loại rau củ tốt nhất cho sức khỏe mùa hè",
  excerpt: "Khám phá những loại rau củ giàu dinh dưỡng giúp cơ thể khỏe mạnh trong những ngày nắng nóng.",
  content: `
    <p>Mùa hè là thời điểm nhiệt độ tăng cao, cơ thể dễ mất nước và thiếu hụt vitamin, khoáng chất. Việc bổ sung các loại rau củ tươi ngon vào chế độ ăn uống hàng ngày sẽ giúp cơ thể khỏe mạnh, tăng cường sức đề kháng.</p>

    <h2>1. Dưa chuột</h2>
    <p>Dưa chuột chứa tới 95% là nước, giúp cơ thể bổ sung độ ẩm, chống mất nước trong những ngày nắng nóng. Ngoài ra, dưa chuột còn chứa vitamin K, vitamin C và các khoáng chất như magie, kali và mangan.</p>

    <h2>2. Cà chua</h2>
    <p>Cà chua giàu lycopene - một chất chống oxy hóa mạnh giúp bảo vệ da khỏi tác hại của tia UV. Đây là loại rau quả không thể thiếu trong mùa hè để bảo vệ làn da của bạn.</p>

    <h2>3. Rau diếp</h2>
    <p>Rau diếp chứa nhiều nước và chất xơ, giúp cơ thể luôn đủ nước và hỗ trợ tiêu hóa. Loại rau này còn chứa vitamin A, vitamin K và folate rất tốt cho sức khỏe.</p>

    <h2>4. Ớt chuông</h2>
    <p>Ớt chuông chứa hàm lượng vitamin C cao gấp 3 lần so với cam. Vitamin C giúp tăng cường hệ miễn dịch, chống lại các bệnh thường gặp trong mùa hè.</p>

    <h2>5. Bí đao</h2>
    <p>Bí đao có tính mát, giúp giải nhiệt cơ thể hiệu quả. Loại quả này còn hỗ trợ thải độc, làm đẹp da và giúp giảm cân.</p>

    <h2>6. Dưa hấu</h2>
    <p>Dưa hấu chứa tới 92% là nước, giúp cơ thể bổ sung nước và các chất điện giải. Đây là loại trái cây lý tưởng để giải khát trong những ngày nắng nóng.</p>

    <h2>7. Cà rốt</h2>
    <p>Cà rốt giàu beta-carotene, một chất chống oxy hóa mạnh giúp bảo vệ da khỏi tác hại của ánh nắng mặt trời. Ngoài ra, cà rốt còn tốt cho mắt và hệ miễn dịch.</p>

    <h2>8. Rau muống</h2>
    <p>Rau muống có tính mát, giàu vitamin A, C và các khoáng chất như sắt, canxi. Đây là loại rau phổ biến trong mùa hè ở Việt Nam.</p>

    <h2>9. Bắp cải</h2>
    <p>Bắp cải chứa nhiều vitamin C và chất xơ, giúp tăng cường hệ miễn dịch và hỗ trợ tiêu hóa. Loại rau này còn có tác dụng giải nhiệt, thanh lọc cơ thể.</p>

    <h2>10. Đậu bắp</h2>
    <p>Đậu bắp giàu chất nhầy giúp bảo vệ niêm mạc dạ dày, hỗ trợ tiêu hóa. Loại rau này còn chứa nhiều vitamin và khoáng chất tốt cho sức khỏe.</p>

    <h2>Kết luận</h2>
    <p>Việc bổ sung các loại rau củ tươi ngon vào chế độ ăn uống hàng ngày không chỉ giúp cơ thể khỏe mạnh mà còn giúp bạn vượt qua mùa hè nắng nóng một cách dễ dàng. Hãy đảm bảo chế độ ăn của bạn đa dạng với các loại rau củ kể trên để có một mùa hè khỏe mạnh.</p>
  `,
  image: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/img1.jpg`,
  category: "Rau củ",
  date: "15/04/2025",
  readTime: "5 phút",
  author: {
    name: "Nguyễn Văn A",
    avatar: `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/img1.jpg`,
    role: "Chuyên gia dinh dưỡng",
  },
  tags: ["Rau củ", "Dinh dưỡng", "Mùa hè", "Sức khỏe"],
}

const BlogDetailPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  console.log('🚀 ~ BlogDetailPage ~ params:', (await params).slug)



  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <HeroBlogDetail />

      {/* Content */}
      <div className="container px-4 sm:px-6 lg:px-8 py-12 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <ContentBlogDetail />

          {/* Sidebar */}
          <RelatedBlog />
        </div>
      </div>
    </div>
  )
}

export default BlogDetailPage
