import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, PlayCircle, X } from "lucide-react";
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

export default function Hero() {
  const [showVideo, setShowVideo] = useState(false);
  const isDesktop = useIsDesktop();

  const handlePrimaryCTA = () => window.open("https://topid.vn/#cta", "_blank");

  return (
    <>
      {showVideo && <VideoModal onClose={() => setShowVideo(false)} />}

      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-50/80 via-background to-background -z-10" />
        <div className="absolute top-1/4 -right-64 w-96 h-96 bg-primary/15 rounded-full blur-3xl opacity-60 -z-10" />
        <div className="absolute bottom-1/4 -left-64 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl opacity-50 -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-primary font-medium text-sm mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Được tin dùng bởi 300+ trung tâm giáo dục
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.1] tracking-tight mb-6">
                Vận hành trung tâm bằng{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                  Dữ liệu thực
                </span>
                , không bằng cảm giác
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground mb-6 leading-relaxed">
                TopID giúp bạn <strong>tự động hóa 80% quy trình</strong> quản lý học viên, học phí và lịch trình. Dành riêng cho các trung tâm đào tạo thế hệ mới.
              </p>

              <ul className="space-y-2 mb-8">
                {[
                  "Quản lý học viên – lớp học – giáo viên",
                  "Tự động tính học phí – xuất hóa đơn điện tử",
                  "Nhắn tin Zalo hàng loạt cho phụ huynh",
                  "Báo cáo doanh thu và vận hành real-time",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-base text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button
                  onClick={handlePrimaryCTA}
                  size="lg"
                  className="h-14 px-8 text-base bg-primary hover:bg-primary/90 text-white rounded-full shadow-[0_0_20px_0_rgba(249,115,22,0.35)] hover:shadow-[0_0_30px_0_rgba(249,115,22,0.55)] hover:-translate-y-1 transition-all duration-300"
                >
                  Dùng thử MIỄN PHÍ 30 ngày
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  onClick={() => setShowVideo(true)}
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-base rounded-full border-2 border-primary/30 hover:border-primary hover:bg-orange-50 text-foreground transition-all duration-300"
                >
                  <PlayCircle className="w-5 h-5 mr-2 text-primary" />
                  Xem giới thiệu TopID
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-y-3 gap-x-6 text-sm text-muted-foreground font-medium">
                {["Không cần thẻ tín dụng", "Dùng thử 30 ngày miễn phí", "Hỗ trợ tư vấn 1-1"].map((text, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative lg:ml-10"
            >
              {/* Floating bob — desktop only */}
              <motion.div
                animate={isDesktop ? { y: [0, -12, 0] } : {}}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="relative rounded-2xl bg-white shadow-2xl shadow-orange-900/10 border border-orange-100/50 overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <img
                    src={`${import.meta.env.BASE_URL}images/dashboard-real.png`}
                    alt="TopID Dashboard thực tế"
                    className="w-full h-auto object-cover object-top transform group-hover:scale-[1.02] transition-transform duration-700"
                  />
                </div>
              </motion.div>

              {/* Floating badges — desktop only */}
              {isDesktop && (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-orange-100 flex items-center gap-4"
                    style={{ y: 0 }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-primary font-bold text-xl"
                    >
                      +25%
                    </motion.div>
                    <div>
                      <p className="text-sm font-bold text-foreground">Tăng trưởng doanh thu</p>
                      <p className="text-xs text-muted-foreground">Sau 3 tháng sử dụng</p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.5 }}
                    className="absolute -top-4 -right-4 bg-white p-3 rounded-xl shadow-lg border border-orange-100 flex items-center gap-3"
                  >
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    </motion.div>
                    <div>
                      <p className="text-xs font-bold text-foreground">7,680+</p>
                      <p className="text-xs text-muted-foreground">Học viên đang quản lý</p>
                    </div>
                  </motion.div>
                </>
              )}
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
