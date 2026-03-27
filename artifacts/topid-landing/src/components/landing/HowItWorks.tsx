import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { UserPlus, Settings, Trophy } from "lucide-react";
import { useIsDesktop } from "@/hooks/useIsDesktop";

const steps = [
  {
    icon: UserPlus,
    title: "1. Đăng ký & Kích hoạt",
    description: "Tạo tài khoản miễn phí trong 1 phút. Cung cấp thông tin cơ bản về trung tâm của bạn.",
    delay: 0,
  },
  {
    icon: Settings,
    title: "2. Setup hệ thống",
    description: "Đội ngũ chuyên viên sẽ hỗ trợ nhập liệu học viên, xếp lịch và tùy chỉnh theo quy trình của bạn.",
    delay: 0.45,
  },
  {
    icon: Trophy,
    title: "3. Quản lý thành công",
    description: "Bắt đầu vận hành trung tâm hoàn toàn tự động, theo dõi báo cáo và nhìn doanh thu tăng trưởng.",
    delay: 0.9,
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const isDesktop = useIsDesktop();

  return (
    <section id="how-it-works" className="py-12 md:py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-900/20 via-slate-900 to-slate-900" />

      {/* Floating ambient orbs — desktop only */}
      {isDesktop && (
        <>
          <motion.div
            className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-10 right-10 w-80 h-80 bg-orange-500/8 rounded-full blur-3xl pointer-events-none"
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          />
        </>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-10 md:mb-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Bắt đầu số hóa chỉ với{" "}
            <span className="text-primary">3 bước đơn giản</span>
          </h2>
          <p className="text-lg text-slate-300">
            Không cần kiến thức IT. Giao diện thân thiện, đội ngũ hỗ trợ 1-1 đồng hành cùng bạn.
          </p>
          <p className="text-sm text-slate-500 mt-2">
            Phần mềm quản lý trung tâm giúp bạn quản lý học viên, lớp học và học phí dễ dàng hơn bao giờ hết!
          </p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-3 gap-4 md:gap-12 relative">
          {/* Animated connector line — desktop only */}
          {isDesktop && (
            <div className="hidden md:block absolute top-10 left-[16%] right-[16%] h-0.5 bg-slate-700 z-0 overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary via-orange-400 to-primary origin-left"
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
              />
              {/* Moving glint */}
              <motion.div
                className="absolute top-0 w-12 h-full bg-gradient-to-r from-transparent via-white/60 to-transparent"
                initial={{ x: "-100%" }}
                animate={inView ? { x: ["−100%", "700%"] } : {}}
                transition={{ duration: 1.0, delay: 1.4, ease: "easeInOut" }}
              />
            </div>
          )}

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: step.delay + 0.2, duration: 0.55, ease: "easeOut" }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              {/* Icon circle with glow */}
              <motion.div
                className="relative w-12 h-12 md:w-20 md:h-20 mb-3 md:mb-6"
                initial={isDesktop ? { scale: 0.4 } : {}}
                animate={inView && isDesktop ? { scale: 1 } : isDesktop ? {} : { scale: 1 }}
                transition={{ delay: step.delay + 0.3, duration: 0.5, type: "spring", stiffness: 280, damping: 18 }}
              >
                <div className="w-12 h-12 md:w-20 md:h-20 bg-slate-800 border-2 border-primary rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(249,115,22,0.25)]">
                  <step.icon className="w-5 h-5 md:w-8 md:h-8 text-primary" />
                </div>
                {/* Ripple — desktop only */}
                {isDesktop && inView && (
                  <>
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-primary/40"
                      initial={{ scale: 1, opacity: 0.8 }}
                      animate={{ scale: 1.8, opacity: 0 }}
                      transition={{ delay: step.delay + 0.8, duration: 1.4, repeat: Infinity, ease: "easeOut" }}
                    />
                    <motion.div
                      className="absolute inset-0 rounded-full border border-primary/20"
                      initial={{ scale: 1, opacity: 0.5 }}
                      animate={{ scale: 2.4, opacity: 0 }}
                      transition={{ delay: step.delay + 1.0, duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                    />
                  </>
                )}
              </motion.div>

              <motion.h3
                className="text-xs md:text-xl font-bold mb-1 md:mb-3"
                initial={isDesktop ? { opacity: 0 } : {}}
                animate={inView && isDesktop ? { opacity: 1 } : {}}
                transition={{ delay: step.delay + 0.55, duration: 0.4 }}
              >
                {step.title}
              </motion.h3>
              <motion.p
                className="text-slate-400 leading-relaxed text-xs md:text-sm hidden md:block"
                initial={isDesktop ? { opacity: 0 } : {}}
                animate={inView && isDesktop ? { opacity: 1 } : {}}
                transition={{ delay: step.delay + 0.7, duration: 0.4 }}
              >
                {step.description}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
