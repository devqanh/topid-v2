import { motion } from "framer-motion";
import { Brain, BookOpen, ShoppingCart, Award, Clock, Sparkles } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Ngân hàng đề thi chuẩn quốc tế",
    desc: "Hàng nghìn đề thi IELTS, VSTEP, TOEIC được biên soạn bởi giáo viên chuyên môn cao, phân loại theo band điểm và kỹ năng.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Brain,
    title: "Chấm thi Speaking & Writing bằng AI",
    desc: "Công nghệ AI tự động chấm điểm Speaking và Writing theo rubric chuẩn quốc tế — nhanh, khách quan, tiết kiệm 80% thời gian giáo viên.",
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    icon: ShoppingCart,
    title: "Marketplace đề thi cho giáo viên",
    desc: "Giáo viên và trung tâm có thể đăng bán bộ đề thi độc quyền, tạo nguồn thu nhập thụ động từ chất lượng giảng dạy của mình.",
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    icon: Award,
    title: "Luyện thi cá nhân hóa cho học viên",
    desc: "Hệ thống phân tích điểm yếu từng học viên, đề xuất lộ trình luyện tập phù hợp để cải thiện band điểm nhanh nhất.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
];

const targets = [
  { label: "Trung tâm IELTS", icon: "🎓" },
  { label: "Trung tâm VSTEP", icon: "📋" },
  { label: "Trung tâm TOEIC", icon: "🏆" },
  { label: "Giáo viên tiếng Anh", icon: "👨‍🏫" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.45, ease: "easeOut" },
  }),
};

export default function ComingSoon() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative">
      {/* Background decorations — own overflow-hidden wrapper so section itself stays unclipped */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 lg:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-violet-500/20 border border-violet-400/30 text-violet-300 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            Nền tảng sắp ra mắt
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
            Hệ thống ra đề &amp; chấm thi{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">
              IELTS · VSTEP · TOEIC
            </span>
          </h2>
          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
            Nền tảng công nghệ giáo dục thế hệ mới — kết hợp ngân hàng đề thi chuẩn quốc tế,
            luyện thi thông minh và chấm thi tự động bằng AI, dành riêng cho giáo viên và
            trung tâm ngoại ngữ chuyên nghiệp.
          </p>

          {/* Target tags */}
          <div className="flex flex-wrap justify-center gap-2.5 mt-6">
            {targets.map((t) => (
              <span
                key={t.label}
                className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 text-white text-sm font-medium px-3.5 py-1.5 rounded-full"
              >
                <span>{t.icon}</span> {t.label}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Two-column: features + dashboard preview */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 items-center">
          {/* Left: feature cards */}

          {/* Mobile: horizontal swipe carousel */}
          <div className="lg:hidden">
            <div
              className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {features.map((f, i) => (
                <div key={i} className="snap-start shrink-0 w-[72vw] max-w-[280px]">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 h-full hover:bg-white/10 transition-colors duration-200">
                    <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${f.bg} mb-3`}>
                      <f.icon className={`w-5 h-5 ${f.color}`} />
                    </div>
                    <h3 className="text-white font-bold text-sm mb-1.5 leading-snug">{f.title}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-slate-500 mt-1">← Vuốt để xem thêm →</p>
          </div>

          {/* Desktop: 2x2 grid */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors duration-200"
              >
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${f.bg} mb-3`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="text-white font-bold text-sm mb-1.5 leading-snug">{f.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Right: dashboard preview — desktop only */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            className="relative hidden lg:block"
          >
            {/* Glow ring */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 blur-2xl" />

            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              {/* Coming soon overlay */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center">
                <div className="inline-flex items-center gap-2 bg-slate-900/90 border border-white/20 text-white text-sm font-semibold px-5 py-2.5 rounded-full backdrop-blur-sm">
                  <Clock className="w-4 h-4 text-violet-400" />
                  Đang phát triển — Ra mắt tháng 6/2026
                </div>
              </div>
              <img
                src={`${import.meta.env.BASE_URL}images/ielts-dashboard.png`}
                alt="Giao diện hệ thống ra đề thi IELTS VSTEP"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-400 text-sm mb-4">
            Đăng ký nhận thông báo sớm &amp; ưu đãi Early Access dành cho trung tâm đầu tiên
          </p>
          <a
            href="https://zalo.me/0327239691"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-bold text-base px-8 py-3.5 rounded-full shadow-lg shadow-violet-900/40 hover:-translate-y-0.5 transition-all duration-200 active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            Đăng ký nhận thông báo sớm
          </a>
        </motion.div>
      </div>
    </section>
  );
}
