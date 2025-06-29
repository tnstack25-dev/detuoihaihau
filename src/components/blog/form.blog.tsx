// "use client";
// import { motion } from "framer-motion";

// const FormBlog = () => {
//   const handleSubmitEmail = (e: React.FormEvent) => {
//     e.preventDefault();
//     console.log("Email submitted");
//   }

//   return (
//     <section className="py-16">
//       <motion.div
//         className="bg-gradient-to-r from-red-300 to-red-500 rounded-2xl p-8 md:p-12 text-white text-center"
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         viewport={{ once: true }}
//       >
//         <h2 className="text-2xl md:text-3xl font-bold mb-4">
//           Đăng ký nhận thông tin mới
//         </h2>
//         <p className="text-red-50 mb-8 max-w-2xl mx-auto">
//           Nhận thông báo khi có thông tin mới về công thức nấu ăn và mẹo bảo
//           quản
//         </p>
//         <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
//           <input
//             type="email"
//             placeholder="Email của bạn"
//             className="px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent w-full"
//           />
//           <button onClick={(e) => handleSubmitEmail(e)} className="px-4 py-2 bg-white text-red-600 hover:bg-red-50 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-600 whitespace-nowrap">
//             Đăng ký
//           </button>
//         </div>
//       </motion.div>
//     </section>
//   );
// };

// export default FormBlog;

'use client';
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { customFetchAPIs } from "@/utils/custom.fetch";

const FormBlog: React.FC = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");

    try {
      const res = await customFetchAPIs<{ message: string, status: number }>({
        url: '/api/send-email',
        method: 'POST',
        body: {
          to: 'detuoihaihau@gmail.com',
          subject: 'Khách hàng liên hệ',
          text: `Email: ${email}\nNội dung: Đăng ký nhận thông tin mới`,
          html: `<p><strong>Email:</strong> ${email}</p><p><strong>Nội dung:</strong> Đăng ký nhận thông tin mới</p>`,
        }
      })

      if (res.status === 200) {
        setStatus("success");
        setEmail("");
      } else {
        throw new Error('Lỗi server');
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section className="py-16">
      <motion.div
        className="bg-gradient-to-r from-red-300 to-red-500 rounded-2xl p-8 md:p-12 text-white text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Đăng ký nhận thông tin mới
        </h2>
        <p className="text-red-50 mb-8 max-w-2xl mx-auto">
          Nhận thông báo khi có thông tin mới về công thức nấu ăn và mẹo bảo
          quản
        </p>

        <form onSubmit={handleSubmitEmail} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Email của bạn"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent w-full"
            disabled={status === "loading" || status === "success"}
          />

          <motion.button
            type="submit"
            disabled={status === "loading" || status === "success"}
            className={`${status === "loading" ? "cursor-wait" : ""} px-4 py-2 bg-white text-red-600 hover:bg-red-50 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-600 whitespace-nowrap`}
            whileTap={{ scale: 0.95 }}
          >
            {status === "loading"
              ? "Đang gửi..."
              : status === "success"
              ? "Đã đăng ký"
              : "Đăng ký"}
          </motion.button>
        </form>

        <div className="mt-4 h-8">
          <AnimatePresence>
            {status === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-center text-white text-lg"
              >
                <CheckCircle className="mr-2" size={20} />
                Cảm ơn bạn đã đăng ký!
              </motion.div>
            )}
            {status === "error" && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-yellow-200"
              >
                Gửi thất bại, hãy thử lại.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};

export default FormBlog;
