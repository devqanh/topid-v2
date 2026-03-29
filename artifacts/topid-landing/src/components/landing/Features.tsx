import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BarChart3, Users, Calendar, Wallet, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useIsDesktop } from "@/hooks/useIsDesktop";

const featureCategories = [
  {
    icon: Wallet,
    title: "Quản trị tài chính",
    color: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
    accent: "group-hover:shadow-blue-200",
    items: [
      "Báo cáo doanh thu real-time",
      "Hóa đơn điện tử chuẩn Thuế",
      "Đối soát giao dịch tự động",
      "Sổ kế toán chuẩn quy định",
    ],
  },
  {
    icon: Users,
    title: "Tuyển sinh & CRM",
    color: "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white",
    accent: "group-hover:shadow-orange-200",
    items: [
      "Tích hợp lead từ Facebook, Zalo",
      "01 Zalo dùng chung cho đội sale",
      "Tự động hẹn lịch chăm sóc",
      "Lưu trữ lịch sử trao đổi",
    ],
  },
  {
    icon: Calendar,
    title: "Giảng dạy & Vận hành",
    color: "bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white",
    accent: "group-hover:shadow-green-200",
    items: [
      "Thời khóa biểu đa chiều",
      "Điểm danh QR / Face ID",
      "Đánh giá học viên 360°",
      "Thi trắc nghiệm trên điện thoại",
    ],
  },
  {
    icon: BarChart3,
    title: "Hiệu suất trung tâm",
    color: "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
    accent: "group-hover:shadow-purple-200",
    items: [
      "Dashboard tổng quan",
      "Đo lường hiệu quả sale",
      "Phân tích kênh marketing",
      "Phân quyền nhân sự rõ ràng",
    ],
  },
  {
    icon: MessageCircle,
    title: "Chăm sóc phụ huynh",
    color: "bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white",
    accent: "group-hover:shadow-teal-200",
    items: [
      "Tự động kết bạn Zalo",
      "Thông báo điểm danh hàng ngày",
      "Gửi hóa đơn & QR thanh toán",
      "Chúc mừng sinh nhật học viên",
    ],
  },
  {
    icon: Wallet,
    title: "Thu học phí thông minh",
    color: "bg-yellow-50 text-yellow-600 group-hover:bg-yellow-600 group-hover:text-white",
    accent: "group-hover:shadow-yellow-200",
    items: [
      "Thiết lập học phí linh hoạt",
      "QR thanh toán tự động",
      "Nhắc phí qua Zalo",
      "Xuất hóa đơn điện tử chuẩn thuế",
    ],
  },
];

function TiltCard({ feature, index, isDesktop }: {
  feature: typeof featureCategories[0];
  index: number;
  isDesktop: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const resetTilt = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" }}
      style={isDesktop ? { rotateX, rotateY, transformPerspective: 800 } : {}}
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={resetTilt}
      className="h-full"
    >
      <Card
        className={`p-5 h-full border border-border/50 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 group ${feature.accent}`}
      >
        <motion.div
          className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 transition-colors duration-300 ${feature.color}`}
          whileHover={isDesktop ? { scale: 1.15, rotate: 5 } : {}}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <feature.icon className="w-5 h-5" />
        </motion.div>
        <h3 className="text-base font-bold text-foreground mb-2">{feature.title}</h3>
        <ul className="space-y-1.5">
          {feature.items.map((item, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </Card>
    </motion.div>
  );
}

export default function Features() {
  const isDesktop = useIsDesktop();

  return (
    <section id="features" className="pt-12 pb-6 md:pt-24 md:pb-12 bg-white relative overflow-hidden">
      {isDesktop && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent w-full"
              style={{ top: `${20 + i * 22}%` }}
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 12 + i * 3, repeat: Infinity, ease: "linear", delay: i * 2 }}
            />
          ))}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-6 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">
            Tính năng cốt lõi
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Hệ thống quản lý trung tâm <span className="text-primary">toàn diện</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Tất cả những gì trung tâm cần để vận hành hiệu quả — trong một nền tảng duy nhất.
          </p>
        </motion.div>

        {/* Mobile: horizontal swipe carousel */}
        <div className="md:hidden">
          <div
            className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {featureCategories.map((feature, index) => (
              <div
                key={index}
                className="snap-start shrink-0 w-[72vw] max-w-[260px]"
              >
                <TiltCard feature={feature} index={index} isDesktop={false} />
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-1">← Vuốt để xem thêm →</p>
        </div>

        {/* Desktop: original grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {featureCategories.map((feature, index) => (
            <TiltCard key={index} feature={feature} index={index} isDesktop={isDesktop} />
          ))}
        </div>
      </div>
    </section>
  );
}
