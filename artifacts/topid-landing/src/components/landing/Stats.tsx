import { motion } from "framer-motion";

export default function Stats() {
  const stats = [
    { value: "10,000+", label: "Trung tâm tin dùng" },
    { value: "98%", label: "Tỷ lệ hài lòng" },
    { value: "+40%", label: "Tăng trưởng doanh thu" },
    { value: "3h", label: "Tiết kiệm mỗi ngày" }
  ];

  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
      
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
              <div className="text-blue-100 font-medium text-sm md:text-base">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
