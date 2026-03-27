import { motion } from "framer-motion";

export default function SocialProof() {
  const centerTypes = [
    "Trung tâm Anh ngữ",
    "Trung tâm Toán tư duy",
    "Trung tâm Năng khiếu",
    "Trung tâm Lập trình",
    "Trung tâm Thể thao",
    "Trung tâm Âm nhạc",
    "Trung tâm Ngoại ngữ",
    "Học viện Kỹ năng",
  ];

  return (
    <section className="py-10 bg-slate-900 overflow-hidden relative">
      {/* Subtle glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <p className="text-center text-base font-bold mb-2 text-white">
          <span className="text-primary">TopID</span>
          <span className="text-white/80"> — Phần mềm quản lý trung tâm hiện đại · toàn diện</span>
        </p>
        <p className="text-center text-sm font-semibold text-slate-400 mb-8 uppercase tracking-wider">
          Được tin dùng bởi 300+ trung tâm giáo dục toàn quốc
        </p>

        {/* Scrolling marquee */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none" />
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-10 whitespace-nowrap"
          >
            {[...centerTypes, ...centerTypes].map((name, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-base font-bold text-slate-300"
              >
                <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                <span className="text-slate-500 font-medium">Phần mềm quản lý</span> {name}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Stats pills — single row, staggered reveal */}
        <div className="mt-8 flex justify-center gap-2 sm:gap-4">
          {[
            { value: "300+", label: "Trung tâm tin dùng" },
            { value: "7,680+", label: "Học viên quản lý" },
            { value: "76,800+", label: "Hóa đơn đã xử lý" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, scale: 0.88 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.13, duration: 0.45, type: "spring", stiffness: 280, damping: 22 }}
              className="flex flex-col sm:flex-row items-center sm:gap-2 bg-white/5 border border-white/10 rounded-2xl sm:rounded-full px-3 sm:px-5 py-2.5 sm:py-2 min-w-0 flex-1 sm:flex-none text-center sm:text-left"
            >
              <span className="font-extrabold text-primary text-base sm:text-lg leading-tight">{stat.value}</span>
              <span className="text-slate-400 text-[11px] sm:text-sm leading-tight mt-0.5 sm:mt-0">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
