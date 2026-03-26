import { motion } from "framer-motion";

export default function Stats() {
  const stats = [
    { value: "230+", label: "Trung tâm đang sử dụng" },
    { value: "7,680+", label: "Học viên được quản lý" },
    { value: "76,800+", label: "Hóa đơn đã xử lý" },
    { value: "+25%", label: "Tăng trưởng doanh thu TB" }
  ];

  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "30px 30px"}} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-white/20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5, type: "spring" }}
              className="text-center px-4"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-2 drop-shadow-md">
                {stat.value}
              </div>
              <div className="text-orange-100 font-medium text-sm md:text-base">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
