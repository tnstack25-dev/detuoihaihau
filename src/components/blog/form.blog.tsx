"use client";
import { motion } from "framer-motion";

const FormBlog = () => {
  const handleSubmitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email submitted");
  }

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
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Email của bạn"
            className="px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent w-full"
          />
          <button onClick={(e) => handleSubmitEmail(e)} className="px-4 py-2 bg-white text-red-600 hover:bg-red-50 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-600 whitespace-nowrap">
            Đăng ký
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default FormBlog;
