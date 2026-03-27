import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, PlayCircle, X, TrendingUp, Users, FileText, Zap } from "lucide-react";
import { useIsDesktop } from "@/hooks/useIsDesktop";

function VideoModal({ onClose }: { onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <iframe
            src="https://www.youtube.com/embed/o2zI19DfqKY?autoplay=1&rel=0"
            title="Giới thiệu TopID"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const bullets = [
  { icon: Users, text: "Quản lý học viên – lớp học – giáo viên" },
  { icon: FileText, text: "Tự động tính học phí – XUẤT HÓA ĐƠN ĐIỆN TỬ" },
  { icon: Zap, text: "Nhắn tin Zalo hàng loạt cho phụ huynh" },
  { icon: TrendingUp, text: "Báo cáo doanh thu & vận hành real-time" },
];

const socialProof = [
  { value: "300+", label: "Trung tâm" },
  { value: "7.680+", label: "Học viên" },
  { value: "+25%", label: "Doanh thu" },
];

export default function Hero() {
  const [showVideo, setShowVideo] = useState(false);
  const isDesktop = useIsDesktop();

  const handlePrimaryCTA = () => {
    const el = document.getElementById("cta");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {showVideo && <VideoModal onClose={() => setShowVideo(false)} />}

      <section className="relative pt-28 pb-20 lg:pt-44 lg:pb-32 overflow-hidden">
        {/* ── Background layers ── */}
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-orange-50 via-white to-white" />
        {/* Mesh dots */}
        <div
          className="absolute inset-0 -z-10 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(circle, #f9731630 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-200/30 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/4" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

            {/* ── Left column ── */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05, duration: 0.4 }}
                className="text-sm font-semibold text-muted-foreground tracking-wide mb-3"
              >
                <span className="text-primary font-extrabold">TopID</span> — Phần mềm quản lý trung tâm hiện đại · toàn diện
              </motion.p>

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.45 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-orange-200 shadow-sm text-primary font-semibold text-sm mb-7"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-70" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
                </span>
                Được tin dùng bởi <strong>300+ trung tâm</strong> giáo dục
              </motion.div>

              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.6 }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-foreground leading-[1.12] tracking-tight mb-5"
              >
                Vận hành trung tâm{" "}
                <br className="hidden sm:block" />
                bằng{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-500 to-orange-400">
                    Dữ liệu thực
                  </span>
                  {/* Underline accent */}
                  <motion.span
                    className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-primary to-orange-400 rounded-full"
                    initial={{ scaleX: 0, originX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.7, duration: 0.6, ease: "easeOut" }}
                  />
                </span>
                ,{" "}
                <br className="hidden lg:block" />
                không bằng cảm giác
              </motion.h1>

              {/* Sub */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.55 }}
                className="text-lg text-muted-foreground mb-7 leading-relaxed max-w-xl"
              >
                TopID giúp bạn <strong className="text-foreground">tự động hóa 80% quy trình</strong> quản lý học viên, học phí và lịch trình.
                Dành riêng cho các trung tâm đào tạo thế hệ mới.
              </motion.p>

              {/* Feature bullets — 2×2 grid */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.55 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8"
              >
                {bullets.map(({ icon: Icon, text }, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 shadow-sm border ${i === 1 ? "bg-[#fde8d4] border-orange-300" : "bg-white/80 border-orange-100"}`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm text-slate-700 font-medium leading-tight">{text}</span>
                  </div>
                ))}
              </motion.div>

              {/* Extra feature tags */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.44, duration: 0.45 }}
                className="flex flex-wrap gap-2 mb-6"
              >
                {["Sổ kế toán", "Hóa đơn điện tử", "Chữ ký số"].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    <svg className="w-3 h-3 shrink-0" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {tag}
                  </span>
                ))}
              </motion.div>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.48, duration: 0.5 }}
                className="flex flex-col sm:flex-row gap-3 mb-8"
              >
                <Button
                  onClick={handlePrimaryCTA}
                  size="lg"
                  className="h-14 px-8 text-base bg-primary hover:bg-primary/90 text-white rounded-full shadow-[0_0_24px_0_rgba(249,115,22,0.4)] hover:shadow-[0_0_36px_0_rgba(249,115,22,0.6)] hover:-translate-y-1 transition-all duration-300 font-bold"
                >
                  Dùng thử MIỄN PHÍ 30 ngày
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  onClick={() => setShowVideo(true)}
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-base rounded-full border-2 border-slate-200 hover:border-primary/50 hover:bg-orange-50 text-foreground transition-all duration-300"
                >
                  <PlayCircle className="w-5 h-5 mr-2 text-primary" />
                  Xem giới thiệu
                </Button>
              </motion.div>

              {/* Social proof strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.62, duration: 0.5 }}
                className="flex items-center gap-6 pt-5 border-t border-slate-100"
              >
                {socialProof.map(({ value, label }, i) => (
                  <div key={i} className="text-center">
                    <div className="text-xl font-extrabold text-primary leading-none">{value}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* ── Right column — dashboard ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, x: 24 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
              className="lg:ml-8 flex flex-col"
            >
              {/* Inner wrapper: image + floating badges positioned relative to image only */}
              <div className="relative">
                {/* Bob animation — desktop only */}
                <motion.div
                  animate={isDesktop ? { y: [0, -12, 0] } : {}}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  {/* Decorative frame ring */}
                  <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-primary/20 via-orange-200/20 to-transparent blur-xl -z-10" />
                  <div className="relative rounded-2xl bg-white shadow-2xl shadow-orange-900/15 border border-orange-100/60 overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10" />
                    <img
                      src={`${import.meta.env.BASE_URL}images/dashboard-real.png`}
                      alt="TopID Dashboard thực tế"
                      className="w-full h-auto object-cover object-top transform group-hover:scale-[1.02] transition-transform duration-700"
                    />
                    {/* Shimmer overlay */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none"
                      initial={{ x: "-100%" }}
                      animate={{ x: "200%" }}
                      transition={{ delay: 1.2, duration: 1.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 6 }}
                    />
                  </div>
                </motion.div>

                {/* Floating badge — revenue (positioned relative to image wrapper) */}
                {isDesktop && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0.85 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 1.1, duration: 0.5, type: "spring" }}
                      className="absolute -bottom-6 -left-6 bg-white px-4 py-3 rounded-2xl shadow-xl border border-orange-100 flex items-center gap-3"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                        className="w-11 h-11 rounded-full bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center text-primary font-extrabold text-sm shrink-0"
                      >
                        +25%
                      </motion.div>
                      <div>
                        <p className="text-sm font-bold text-foreground">Tăng trưởng doanh thu</p>
                        <p className="text-xs text-muted-foreground">Sau 3 tháng sử dụng</p>
                      </div>
                    </motion.div>

                    {/* Floating badge — students */}
                    <motion.div
                      initial={{ opacity: 0, y: -20, scale: 0.85 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 1.3, duration: 0.5, type: "spring" }}
                      className="absolute -top-5 -right-4 bg-white px-4 py-3 rounded-2xl shadow-xl border border-orange-100 flex items-center gap-3"
                    >
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
                        className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center shrink-0"
                      >
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      </motion.div>
                      <div>
                        <p className="text-sm font-bold text-foreground">7.680+</p>
                        <p className="text-xs text-muted-foreground">Học viên đang quản lý</p>
                      </div>
                    </motion.div>
                  </>
                )}
              </div>

              {/* Pricing tag — outside image wrapper, safely below */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.5 }}
                className="mt-12 flex justify-center"
              >
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-full px-5 py-2.5 shadow-sm">
                  <span className="text-lg">💡</span>
                  <span className="text-sm text-slate-600">Quản lý trung tâm chỉ từ</span>
                  <span className="text-base font-extrabold text-primary">2 triệu/năm</span>
                  <span className="bg-primary text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wide">Tiết kiệm</span>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
