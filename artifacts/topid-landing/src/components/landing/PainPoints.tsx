import { motion } from "framer-motion";
import { AlertTriangle, BookOpen, DollarSign, Eye, TrendingUp, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useIsDesktop } from "@/hooks/useIsDesktop";

const painPoints = [
  {
    icon: BookOpen,
    title: "Quy trình rối tung",
    description: "Vẫn dùng sổ sách, Excel… càng nhiều việc càng cần nhiều nhân sự, tốn chi phí vận hành.",
  },
  {
    icon: DollarSign,
    title: "Đau đầu với học phí",
    description: "Tính tay, nhắc thủ công, công nợ lằng nhằng, thất thoát doanh thu mỗi tháng.",
  },
  {
    icon: AlertTriangle,
    title: "Nhân sự kiệt sức",
    description: "Sale nhắn tin cả ngày, giáo viên cập nhật tay, kế toán đối soát giấy tờ — sai sót nhiều.",
  },
  {
    icon: Eye,
    title: '"Mù" dữ liệu',
    description: "Không tính được doanh thu, công nợ, lớp nào lời lỗ — khó đưa ra quyết định đúng.",
  },
  {
    icon: TrendingUp,
    title: "Đối thủ vượt mặt",
    description: "Các trung tâm khác đã áp dụng công nghệ, tự động hóa quy trình và tăng trưởng nhanh hơn bạn.",
  },
  {
    icon: FileText,
    title: "Rủi ro pháp lý",
    description: "Nhà nước siết chặt: yêu cầu hóa đơn điện tử, báo cáo thuế chuẩn quy định — không đáp ứng là phạt.",
  },
];

export default function PainPoints() {
  const isDesktop = useIsDesktop();

  return (
    <section className="py-16 md:py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-10 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-red-500 font-bold tracking-wider uppercase text-sm mb-2 block">
            Vấn đề thực tế
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Thực tế <span className="text-red-500">"đau đầu"</span> của các trung tâm
          </h2>
          <p className="text-lg text-muted-foreground">
            Trung tâm kiệt quệ, bạn mệt mỏi, tiền bay, học viên bỏ, đối thủ vượt mặt.
          </p>
        </motion.div>

        {/* Mobile: horizontal swipe carousel */}
        <div className="md:hidden mb-10">
          <div
            className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {painPoints.map((point, index) => (
              <div
                key={index}
                className="snap-start shrink-0 w-[72vw] max-w-[260px]"
              >
                <Card className="p-5 h-full bg-white border-red-100 group">
                  <div className="w-11 h-11 bg-red-50 rounded-xl flex items-center justify-center mb-3">
                    <point.icon className="w-5 h-5 text-red-500" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800 mb-1.5">{point.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{point.description}</p>
                </Card>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-1">← Vuốt để xem thêm →</p>
        </div>

        {/* Desktop: original grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {painPoints.map((point, index) => {
            const col = index % 3;
            const desktopInitial = col === 0 ? { opacity: 0, x: -50 }
              : col === 2 ? { opacity: 0, x: 50 }
              : { opacity: 0, y: 40 };

            return (
              <motion.div
                key={index}
                initial={desktopInitial}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.55, ease: "easeOut" }}
                whileHover={{ y: -6, scale: 1.02 }}
              >
                <Card className="p-6 h-full bg-white hover:shadow-xl transition-all duration-300 border-red-100 hover:border-red-200 group">
                  <motion.div
                    className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-4"
                    whileHover={{ rotate: [0, -10, 10, -6, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <point.icon className="w-6 h-6 text-red-500" />
                  </motion.div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{point.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{point.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-slate-500 text-sm mb-4">
            Đã đến lúc để 1 phần mềm quản lý trung tâm chuyên nghiệp xử lý, hãy xem ngay giải pháp của chúng tôi!
          </p>
          <Button
            size="lg"
            onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
            className="h-12 px-8 rounded-full bg-primary text-white hover:bg-primary/90 transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-orange-200"
          >
            Xem ngay giải pháp từ TopID →
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
